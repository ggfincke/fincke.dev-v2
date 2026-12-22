// scripts/accessibility.ts
// axe accessibility scans of each public route against a running local server

import { AxeBuilder } from '@axe-core/playwright'
import { mkdirSync, writeFileSync } from 'node:fs'
import type { Browser, Page } from 'playwright'
import { SOCIAL_LINKS_CONTENT } from '~/content/home'
import { mapWithConcurrency } from '~/scripts/lib/async'
import {
  DEFAULT_PREVIEW_PORT,
  getLocalBaseUrl,
  getRouteUrl,
  launchBrowser,
  PREVIEW_SERVER_HINT,
  REPORTS_DIR,
} from '~/scripts/lib/browserAudit'
import { printDivider, printTable } from '~/scripts/lib/cliFormat'
import { requireRunningServer } from '~/scripts/lib/devServer'
import { getRouteIdentityFailures } from '~/scripts/lib/routeIdentity'
import { PUBLIC_ROUTES, type PublicRoute } from '~/scripts/lib/siteManifest'

const SCAN_CONCURRENCY = 2

const BASE_URL = getLocalBaseUrl(DEFAULT_PREVIEW_PORT)

const BLOCKING_IMPACTS = new Set(['critical', 'serious'])

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

interface Scan
{
  // printed w/ each result & names the report file, so it must be unique
  name: string
  route: PublicRoute
  viewport: { width: number; height: number }
  // reveal the phone number first; its popup isn't in the page until then
  phonePopup?: boolean
}

const DESKTOP_VIEWPORT = { width: 1280, height: 720 }
// narrow enough that the archive renders cards instead of its table
const PHONE_VIEWPORT = { width: 390, height: 844 }
// a short laptop window, where the home page shrinks its text to fit
const SHORT_VIEWPORT = { width: 1366, height: 650 }

const SCANS: readonly Scan[] = PUBLIC_ROUTES.flatMap((route) => [
  { name: route.slug, route, viewport: DESKTOP_VIEWPORT },
  { name: `${route.slug}-390x844`, route, viewport: PHONE_VIEWPORT },
  ...(route.slug === 'home'
    ? [DESKTOP_VIEWPORT, SHORT_VIEWPORT].map((viewport) => ({
        name: `home-phone-popup-${viewport.width}x${viewport.height}`,
        route,
        viewport,
        phonePopup: true,
      }))
    : []),
])

interface ScanResult
{
  scan: string
  violations: number
  blocking: number
  warnings: number
  report: string
}

async function main()
{
  await requireRunningServer(BASE_URL, PREVIEW_SERVER_HINT)

  mkdirSync(REPORTS_DIR, { recursive: true })

  const browser = await launchBrowser()

  try
  {
    const blockingMessages: string[] = []
    const results = await mapWithConcurrency(
      SCANS,
      SCAN_CONCURRENCY,
      async (scan) => runScan(browser, scan, blockingMessages)
    )

    printDivider(102)
    printTable(results, [
      { header: 'Scan', width: 28, format: (r) => r.scan },
      { header: 'Violations', width: 12, format: (r) => String(r.violations) },
      { header: 'Blocking', width: 10, format: (r) => String(r.blocking) },
      { header: 'Warnings', width: 10, format: (r) => String(r.warnings) },
      { header: 'Report', format: (r) => r.report },
    ])
    console.log('='.repeat(102))
    console.log(`\nAccessibility reports saved to ${REPORTS_DIR}\n`)

    if (blockingMessages.length > 0)
    {
      console.error('Blocking accessibility gate failures:')
      for (const message of blockingMessages)
      {
        console.error(`- ${message}`)
      }
      process.exitCode = 1
    }
  }
  finally
  {
    await browser.close()
  }
}

// entrance classes that keep content hidden under reduced motion. axe skips
// what it can't see, so such a page would pass as a clean scan. the list comes
// from the served css, so a new class is checked w/o adding it anywhere
async function findHiddenEntranceClasses(page: Page): Promise<string[]>
{
  const { entrances, hidden } = await page.evaluate<{
    entrances: string[]
    hidden: string[]
  }>(`(() => {
    const flatten = (rules) =>
      [...rules].flatMap((rule) => [rule, ...flatten(rule.cssRules ?? [])])
    const rules = flatten([...document.styleSheets].flatMap((s) => [...s.cssRules]))

    // an entrance = a class whose keyframes end at opacity 1. the start frame
    // is optional in css, since the opacity-0 utility can stand in for it
    const fadeIns = new Set(rules
      .filter((rule) => rule instanceof CSSKeyframesRule && [...rule.cssRules].some(
        (frame) => /(^|, )100%/.test(frame.keyText) && parseFloat(frame.style.opacity) === 1))
      .map((rule) => rule.name))
    // a shorthand w/ a var(), as tailwind writes theme animations, has no name
    // of its own until the variable is filled in
    const root = getComputedStyle(document.documentElement)
    const animationNames = ({ animationName, animation }) =>
      (animationName || animation.replace(/var\\((--[\\w-]+)\\)/g,
        (_, variable) => root.getPropertyValue(variable))).split(/[\\s,]+/)
    const entrances = [...new Set(rules
      .filter((rule) => rule.style
        && animationNames(rule.style).some((name) => fadeIns.has(name)))
      .flatMap((rule) => rule.selectorText.split(', ')))]

    // tooltips, open details & the loading page aren't mounted here, so every
    // class gets a probe, w/ the opacity-0 utility the components add to it
    const probes = entrances.map((selector) => {
      const probe = document.createElement('div')
      probe.className = selector.slice(1) + ' opacity-0'
      return probe
    })
    document.body.append(...probes)

    // no match at all = a selector the probe can't stand in for; report it too
    const hidden = entrances.filter((selector) => {
      const els = [...document.querySelectorAll(selector)]
      return els.length === 0
        || els.some((el) => parseFloat(getComputedStyle(el).opacity) < 0.99)
    })
    for (const probe of probes) probe.remove()

    return { entrances, hidden }
  })()`)

  if (entrances.length === 0)
  {
    throw new Error('No entrance class found in the served css')
  }

  return hidden
}

// opens the page a scan describes & returns why a clean result would prove
// nothing, e.g. the wrong page or content that axe can't see
async function openScanPage(
  page: Page,
  { route, phonePopup }: Scan
): Promise<string[]>
{
  const url = getRouteUrl(BASE_URL, route.path)
  const response = await page.goto(url, { waitUntil: 'networkidle' })
  await page.locator('main').waitFor({ state: 'visible', timeout: 10_000 })

  const failures = await getRouteIdentityFailures(page, response, route)

  const hiddenClasses = await findHiddenEntranceClasses(page)
  if (hiddenClasses.length > 0)
  {
    failures.push(
      `entrance classes still start hidden under reduced motion - ${hiddenClasses.join(', ')}`
    )
  }

  if (phonePopup)
  {
    await page
      .getByRole('button', { name: SOCIAL_LINKS_CONTENT.showPhoneLabel })
      .click()
    await page.locator('a[href^="tel:"]').waitFor({ state: 'visible' })
  }

  return failures
}

async function runScan(
  browser: Browser,
  scan: Scan,
  blockingMessages: string[]
): Promise<ScanResult>
{
  const { name, viewport } = scan
  console.log(`\nAuditing accessibility for ${name}...`)

  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport,
  })

  try
  {
    const page = await context.newPage()
    for (const failure of await openScanPage(page, scan))
    {
      blockingMessages.push(`${name}: ${failure}`)
    }

    const axeResults = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze()

    const reportFilename = `accessibility-${name}.json`
    const reportPath = `${REPORTS_DIR}/${reportFilename}`
    writeFileSync(reportPath, JSON.stringify(axeResults, null, 2))

    const blockingViolations = axeResults.violations.filter((violation) =>
      isBlockingImpact(violation.impact)
    )

    for (const violation of blockingViolations)
    {
      blockingMessages.push(
        [
          `${name}: ${violation.id} (${violation.impact})`,
          violation.help,
          `Nodes: ${formatTargets(
            violation.nodes.map((node) => formatTarget(node.target))
          )}`,
        ].join(' - ')
      )
    }

    console.log(`  Report saved: ${reportPath}`)

    return {
      scan: name,
      violations: axeResults.violations.length,
      blocking: blockingViolations.length,
      warnings: axeResults.violations.length - blockingViolations.length,
      report: reportFilename,
    }
  }
  finally
  {
    await context.close()
  }
}

function formatTargets(targets: readonly string[]): string
{
  const shownTargets = targets.slice(0, 3)
  const suffix = targets.length > shownTargets.length ? ' ...' : ''

  return `${shownTargets.join('; ')}${suffix}`
}

function formatTarget(target: unknown): string
{
  if (!Array.isArray(target))
  {
    return String(target)
  }

  return target
    .map((part) => (typeof part === 'string' ? part : JSON.stringify(part)))
    .join(' ')
}

function isBlockingImpact(impact: string | null | undefined): boolean
{
  return typeof impact === 'string' && BLOCKING_IMPACTS.has(impact)
}

await main()
