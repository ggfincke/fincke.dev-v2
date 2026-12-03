// scripts/lib/routeIdentity.ts
// proves a browser check landed on the route it meant to inspect

import type { Page, Response } from 'playwright'

import { HERO_CONTENT } from '~/content/home'
import { PROJECTS_CONTENT } from '~/content/projects'
import type { PublicRoute, PublicRouteSlug } from '~/scripts/lib/siteManifest'
import { getPublicRouteUrl } from '~/shared/routing/publicRoutes'

// the h1 each route renders, read from the same content the pages use; keyed
// by slug so a new route can't be added w/o one
const ROUTE_HEADINGS: Readonly<Record<PublicRouteSlug, string>> = {
  home: HERO_CONTENT.name,
  projects: PROJECTS_CONTENT.archiveTitle,
}

const HEADING_TIMEOUT_MS = 10_000

// a redirect or misroute shows up as a different final path
export function getFinalUrlFailure(
  route: PublicRoute,
  finalUrl: string
): string | undefined
{
  const { pathname } = new URL(finalUrl)
  return pathname === route.path
    ? undefined
    : `expected to end on ${route.path} but ended on ${pathname}`
}

interface StaticHead
{
  title: string
  canonical: string | null
}

// the document as served, before the client rewrites the DOM head: an SPA
// fallback to index.html passes status, path & h1 but carries the home head.
// parsed by the browser so entities, comments & attribute order can't mislead
async function getStaticHeadFailures(
  page: Page,
  servedHtml: string,
  route: PublicRoute
): Promise<string[]>
{
  const { title, canonical } = await page.evaluate<StaticHead>(`(() => {
    const doc = new DOMParser().parseFromString(${JSON.stringify(servedHtml)}, 'text/html')
    const link = doc.querySelector('link[rel="canonical"]')
    return { title: doc.title, canonical: link && link.getAttribute('href') }
  })()`)

  const failures: string[] = []
  if (title !== route.head.title)
  {
    failures.push(
      `expected served <title> "${route.head.title}" but got "${title}"`
    )
  }

  const expectedCanonical = getPublicRouteUrl(route)
  if (canonical !== expectedCanonical)
  {
    failures.push(
      `expected served canonical ${expectedCanonical} but got ${canonical ?? 'none'}`
    )
  }

  return failures
}

// status, final path, the served head & the route's own h1; main-landmark
// text alone can't tell the archive from a home page served in its place
export async function getRouteIdentityFailures(
  page: Page,
  response: Response | null,
  route: PublicRoute
): Promise<string[]>
{
  const failures: string[] = []
  const status = response?.status()
  if (status !== 200)
  {
    failures.push(`expected HTTP 200 but got ${status ?? 'no response'}`)
  }

  const urlFailure = getFinalUrlFailure(route, page.url())
  if (urlFailure)
  {
    failures.push(urlFailure)
  }

  if (response)
  {
    failures.push(
      ...(await getStaticHeadFailures(page, await response.text(), route))
    )
  }

  const expected = ROUTE_HEADINGS[route.slug]
  await page
    .locator('h1', { hasText: expected })
    .first()
    .waitFor({ state: 'attached', timeout: HEADING_TIMEOUT_MS })
    .catch(() => undefined)
  const headings = (await page.locator('h1').allTextContents()).map((text) =>
    text.replace(/\s+/g, ' ').trim()
  )
  if (headings.length !== 1 || headings[0] !== expected)
  {
    failures.push(
      `expected one h1 "${expected}" but found ${JSON.stringify(headings)}`
    )
  }

  return failures
}
