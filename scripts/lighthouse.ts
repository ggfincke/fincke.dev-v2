// scripts/lighthouse.ts
// runs Lighthouse audits on every public route & outputs scores + HTML reports

// usage: bun run lighthouse (requires "bun run preview" on localhost:4173)

// Lighthouse needs a production build for accurate scores; reduced motion keeps
// delayed entrance animations from hiding all initial content from FCP detection

// the CI gate uses desktop/provided throttling so scores track the preview run
// instead of shared-runner CPU simulation variance

import { launch } from 'chrome-launcher'
import lighthouse, { type RunnerResult } from 'lighthouse'
import { mkdirSync, writeFileSync } from 'node:fs'
import type { Browser } from 'playwright'
import { printDivider, printTable } from '~/scripts/lib/cliFormat'
import { requireRunningServer } from '~/scripts/lib/devServer'
import {
  getFinalUrlFailure,
  getRouteIdentityFailures,
} from '~/scripts/lib/routeIdentity'
import { PUBLIC_ROUTES, type PublicRoute } from '~/scripts/lib/siteManifest'
import {
  getLocalBaseUrl,
  getRouteUrl,
  launchBrowser,
  LIGHTHOUSE_CHROME_FLAGS,
  PREVIEW_SERVER_HINT,
  REPORTS_DIR,
} from '~/scripts/lib/browserAudit'

const BASE_URL = getLocalBaseUrl()

const CATEGORIES = [
  'performance',
  'accessibility',
  'best-practices',
  'seo',
] as const

const SCORE_THRESHOLDS: Record<LighthouseCategory, number> = {
  performance: 90,
  accessibility: 100,
  'best-practices': 100,
  seo: 100,
}

// one stall on a shared runner can sink a single performance score, so a real
// slowdown has to miss the threshold on every attempt
const MAX_PERFORMANCE_ATTEMPTS = 3

const LIGHTHOUSE_SCREEN_EMULATION = {
  mobile: false,
  width: 1350,
  height: 940,
  deviceScaleFactor: 1,
  disabled: false,
} as const

type LighthouseCategory = (typeof CATEGORIES)[number]

interface RouteResult
{
  route: string
  scores: Record<LighthouseCategory, string>
  status: 'pass' | 'fail'
  error?: string
}

async function main()
{
  await requireRunningServer(BASE_URL, PREVIEW_SERVER_HINT)

  mkdirSync(REPORTS_DIR, { recursive: true })

  // Lighthouse reports neither the h1 nor the document as served, so the
  // identity check the other gates use runs in its own Playwright browser
  const identityBrowser = await launchBrowser()
  const chrome = await launch({
    chromeFlags: [...LIGHTHOUSE_CHROME_FLAGS],
  })

  try
  {
    const failures: string[] = []
    const results: RouteResult[] = []

    // Lighthouse shares process-level performance marks/logger state, so keep
    // route audits serial while they share one Chrome instance.
    for (const route of PUBLIC_ROUTES)
    {
      results.push(
        await auditRoute(route, chrome.port, identityBrowser, failures)
      )
    }

    printDivider(72)
    printTable(results, [
      { header: 'Route', width: 14, format: (r) => r.route },
      {
        header: 'Performance',
        width: 16,
        format: (r) => r.scores['performance'],
      },
      {
        header: 'Accessibility',
        width: 16,
        format: (r) => r.scores['accessibility'],
      },
      {
        header: 'Best Practices',
        width: 18,
        format: (r) => r.scores['best-practices'],
      },
      {
        header: 'SEO',
        width: 8,
        format: (r) => r.scores['seo'],
      },
      {
        header: 'Status',
        format: (r) => r.status + (r.error ? `  (${r.error})` : ''),
      },
    ])
    console.log('='.repeat(72))
    console.log(`\nReports saved to ${REPORTS_DIR}\n`)

    if (failures.length > 0)
    {
      console.error('Lighthouse failures:')
      for (const failure of failures)
      {
        console.error(`- ${failure}`)
      }
      process.exitCode = 1
    }
  }
  finally
  {
    await chrome.kill()
    await identityBrowser.close()
  }
}

// status, final path, served head & h1, on a page closed before the audit
// starts so it can't compete w/ the measured load
async function getIdentityFailures(
  browser: Browser,
  url: string,
  route: PublicRoute
): Promise<string[]>
{
  const context = await browser.newContext({ reducedMotion: 'reduce' })

  try
  {
    const page = await context.newPage()
    const response = await page.goto(url, { waitUntil: 'networkidle' })
    return await getRouteIdentityFailures(page, response, route)
  }
  finally
  {
    await context.close()
  }
}

function toPercent(score: number | null | undefined): number | null
{
  return typeof score === 'number' ? Math.round(score * 100) : null
}

function onlyMissesPerformance({ lhr }: RunnerResult): boolean
{
  if (lhr.runtimeError?.code)
  {
    return false
  }

  return CATEGORIES.every((cat) =>
  {
    const score = toPercent(lhr.categories[cat]?.score)
    if (score === null)
    {
      return false
    }

    const passes = score >= SCORE_THRESHOLDS[cat]
    return cat === 'performance' ? !passes : passes
  })
}

// every other failure is returned right away, since a retry could only hide it
async function runLighthouse(
  url: string,
  chromePort: number | undefined
): Promise<RunnerResult | undefined>
{
  for (let attempt = 1; ; attempt++)
  {
    const result = await lighthouse(url, {
      port: chromePort,
      output: 'html',
      logLevel: 'error',
      onlyCategories: [...CATEGORIES],
      formFactor: 'desktop',
      screenEmulation: LIGHTHOUSE_SCREEN_EMULATION,
      throttlingMethod: 'provided',
    })

    if (
      !result ||
      !onlyMissesPerformance(result) ||
      attempt === MAX_PERFORMANCE_ATTEMPTS
    )
    {
      return result
    }

    const score = toPercent(result.lhr.categories['performance']?.score)
    console.log(
      `  Performance ${score} < ${SCORE_THRESHOLDS.performance} on attempt ${attempt} of ${MAX_PERFORMANCE_ATTEMPTS}, retrying`
    )
  }
}

async function auditRoute(
  route: PublicRoute,
  chromePort: number | undefined,
  identityBrowser: Browser,
  failures: string[]
): Promise<RouteResult>
{
  const url = getRouteUrl(BASE_URL, route.path)
  console.log(`\nAuditing ${url}...`)

  // scores for the wrong page say nothing about this route
  const routeFailures = await getIdentityFailures(identityBrowser, url, route)

  const result = await runLighthouse(url, chromePort)

  if (!result)
  {
    const emptyScores = Object.fromEntries(
      CATEGORIES.map((cat) => [cat, 'N/A'])
    ) as Record<LighthouseCategory, string>
    const failure = `Lighthouse returned no result for ${url}`
    routeFailures.push(failure)
    failures.push(...routeFailures.map((each) => `${route.slug}: ${each}`))
    console.error(`  ${failure}`)
    return { route: route.slug, scores: emptyScores, status: 'fail' }
  }

  const reportPath = `${REPORTS_DIR}/lighthouse-${route.slug}.html`
  writeFileSync(reportPath, result.report as string)
  console.log(`  Report saved: ${reportPath}`)

  const runtimeError = result.lhr.runtimeError
  if (runtimeError?.code)
  {
    routeFailures.push(`${runtimeError.code}: ${runtimeError.message}`)
  }

  // the audited load itself must also end on this route
  const urlFailure = getFinalUrlFailure(route, result.lhr.finalDisplayedUrl)
  if (urlFailure)
  {
    routeFailures.push(urlFailure)
  }

  const scores = {} as Record<LighthouseCategory, string>
  for (const cat of CATEGORIES)
  {
    const category = result.lhr.categories[cat]
    const score = toPercent(category?.score)

    scores[cat] = score === null ? 'N/A' : String(score)

    if (score === null)
    {
      routeFailures.push(`${cat} score was unavailable`)
      continue
    }

    if (score < SCORE_THRESHOLDS[cat])
    {
      routeFailures.push(`${cat} score ${score} < ${SCORE_THRESHOLDS[cat]}`)
    }
  }

  failures.push(...routeFailures.map((failure) => `${route.slug}: ${failure}`))

  return {
    route: route.slug,
    scores,
    status: routeFailures.length > 0 ? 'fail' : 'pass',
    error: routeFailures.length > 0 ? runtimeError?.code : undefined,
  }
}

await main()
