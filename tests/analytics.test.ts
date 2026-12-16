// tests/analytics.test.ts
// coverage for the analytics pages function & the browser-to-function contract

import { existsSync, readFileSync } from 'node:fs'

import { afterEach, describe, expect, it, vi } from 'vitest'

import type { AnalyticsEvent } from '~/shared/analytics/events'
import { SITE_ORIGIN } from '~/shared/routing/publicRoutes'
import { PROJECT_IDS } from '~/shared/types/projects'

import * as analyticsFunction from '../functions/api/analytics'

type AnalyticsContext = Parameters<typeof analyticsFunction.onRequestPost>[0]
type AnalyticsHandler = (context: AnalyticsContext) => Response

const GEO = {
  country: 'US',
  regionCode: 'PA',
  city: 'Pittsburgh',
  asOrganization: 'Comcast Cable',
}
const PROJECT_ID = PROJECT_IDS[0]
const VISIT_ID = '3f2b8c1e-5d4a-4e7b-9c6f-0a1b2c3d4e5f'
const QUERY_PAGE_VIEW = 'path=/projects&event=page_view&source=x&device=mobile'

const DESKTOP_USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const IPHONE_USER_AGENT =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
const CRAWLER_USER_AGENT =
  'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'

// mirrors pages routing: a verb-specific export wins, onRequest takes the rest
function dispatch(request: Request, env: AnalyticsContext['env']): Response
{
  const verb = `${request.method[0]}${request.method.slice(1).toLowerCase()}`
  const handlers = analyticsFunction as Record<
    string,
    AnalyticsHandler | undefined
  >
  const handler = handlers[`onRequest${verb}`] ?? analyticsFunction.onRequest

  return handler({ request, env })
}

// runs one request through the function w/ geo attached & a fake dataset
function send(request: Request, { bound = true } = {})
{
  const blobs: string[][] = []
  const dataset = {
    writeDataPoint: (point: { blobs: string[] }) =>
      void blobs.push(point.blobs),
  }
  const response = dispatch(
    Object.assign(request, { cf: GEO }),
    bound ? { PAGE_VIEWS: dataset } : {}
  )

  return { response, blobs }
}

// the query strings here are literal on purpose: they pin the wire keys
function request(
  query: string,
  { method = 'POST', origin = SITE_ORIGIN, host = SITE_ORIGIN } = {}
)
{
  return new Request(`${host}/api/analytics?${query}`, {
    method,
    headers: origin ? { Origin: origin } : {},
  })
}

interface Visit
{
  href: string
  referrer?: string
  userAgent?: string
  webdriver?: boolean
  prerendering?: boolean
  // the tab already holds this visit id; w/o it there is no sessionStorage
  visitId?: string
}

// loads the real client as a production page would: fresh module state,
// stubbed browser globals & a fetch that records what the browser would send
async function visit({
  href,
  referrer = '',
  userAgent = DESKTOP_USER_AGENT,
  webdriver = false,
  prerendering = false,
  visitId,
}: Visit)
{
  const location = new URL(href)
  const sent: Request[] = []
  const listeners: (() => void)[] = []
  const page = {
    referrer,
    prerendering,
    addEventListener: (_type: string, listener: () => void) =>
      void listeners.push(listener),
  }

  vi.resetModules()
  vi.stubEnv('PROD', true)
  const storage = visitId ? { sessionStorage: { getItem: () => visitId } } : {}
  vi.stubGlobal('window', { location, ...storage })
  vi.stubGlobal('document', page)
  vi.stubGlobal('navigator', { userAgent, webdriver, maxTouchPoints: 0 })
  vi.stubGlobal('fetch', (input: string, init: RequestInit) =>
  {
    // a browser resolves the relative url & adds Origin & User-Agent itself
    sent.push(
      new Request(new URL(input, location.origin), {
        ...init,
        headers: { Origin: location.origin, 'User-Agent': userAgent },
      })
    )
    return Promise.resolve(new Response(null, { status: 204 }))
  })

  const { trackAnalyticsEvent } = await import('~/shared/analytics/track-event')
  const activate = () =>
  {
    page.prerendering = false
    listeners.forEach((listener) => listener())
  }

  return { trackAnalyticsEvent, sent, activate }
}

afterEach(() =>
{
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

// blob order below is the stored layout: path, country, region, city, event,
// project, destination, source, device, visit, network, flag (blob1 to blob12).
// requests built here carry no user agent, so the function flags them suspect
describe('analytics function', () =>
{
  it('stores a page view w/ geo, source & device', () =>
  {
    const { response, blobs } = send(
      request(
        'path=/projects&event=page_view&source=LinkedIn.com&device=mobile'
      )
    )

    expect(response.status).toBe(204)
    expect(blobs).toEqual([
      [
        '/projects',
        'US',
        'PA',
        'Pittsburgh',
        'page_view',
        '',
        '',
        'linkedin.com',
        'mobile',
        '',
        'Comcast Cable',
        'suspect',
      ],
    ])
  })

  it('stores a click w/o geo', () =>
  {
    const { response, blobs } = send(
      request(
        `path=/&event=project_click&project=${PROJECT_ID}&destination=repo`
      )
    )

    expect(response.status).toBe(204)
    expect(blobs).toEqual([
      [
        '/',
        '',
        '',
        '',
        'project_click',
        PROJECT_ID,
        'repo',
        '',
        '',
        '',
        '',
        'suspect',
      ],
    ])
  })

  it('rejects a request from any other origin', () =>
  {
    const rejected = [
      request(QUERY_PAGE_VIEW, { origin: '' }),
      request(QUERY_PAGE_VIEW, { origin: 'https://evil.example' }),
      request(QUERY_PAGE_VIEW, { host: 'https://fincke-dev.pages.dev' }),
    ].map((foreign) => send(foreign))

    expect(rejected.map(({ response }) => response.status)).toEqual([
      403, 403, 403,
    ])
    expect(rejected.flatMap(({ blobs }) => blobs)).toEqual([])
  })

  it('rejects an unknown event, path or project', () =>
  {
    const rejected = [
      'path=/&event=signup',
      'path=/admin&event=page_view',
      'path=/&event=project_click&project=nope&destination=repo',
    ].map((query) => send(request(query)))

    expect(rejected.map(({ response }) => response.status)).toEqual([
      400, 400, 400,
    ])
    expect(rejected.flatMap(({ blobs }) => blobs)).toEqual([])
  })

  it('answers 503 w/o the dataset binding', () =>
  {
    const { response } = send(request(QUERY_PAGE_VIEW), { bound: false })

    expect(response.status).toBe(503)
  })

  it('answers every other method w/ 405', () =>
  {
    for (const method of ['GET', 'HEAD', 'PUT', 'DELETE'])
    {
      const { response, blobs } = send(request(QUERY_PAGE_VIEW, { method }))

      expect([method, response.status]).toEqual([method, 405])
      expect(response.headers.get('Allow')).toBe('POST')
      expect(blobs).toEqual([])
    }
  })
})

describe('analytics client -> function contract', () =>
{
  it('stores every client event in the stored blob layout', async () =>
  {
    const { trackAnalyticsEvent, sent } = await visit({
      href: `${SITE_ORIGIN}/Projects/`,
      referrer: 'https://www.linkedin.com/feed/',
      userAgent: IPHONE_USER_AGENT,
      visitId: VISIT_ID,
    })
    // keyed by type so a new event type can't ship w/o a sample here
    const events: Record<AnalyticsEvent['type'], AnalyticsEvent> = {
      page_view: { type: 'page_view' },
      resume_click: { type: 'resume_click' },
      project_click: {
        type: 'project_click',
        projectId: PROJECT_ID,
        destination: 'live',
      },
      contact_click: { type: 'contact_click', destination: 'linkedin' },
    }

    Object.values(events).forEach((event) => trackAnalyticsEvent(event))
    const stored = sent.map((clientRequest) => send(clientRequest))

    expect(stored.map(({ response }) => response.status)).toEqual([
      204, 204, 204, 204,
    ])
    expect(stored.flatMap(({ blobs }) => blobs)).toEqual([
      [
        '/projects',
        'US',
        'PA',
        'Pittsburgh',
        'page_view',
        '',
        '',
        'linkedin.com',
        'mobile',
        VISIT_ID,
        'Comcast Cable',
        '',
      ],
      [
        '/projects',
        '',
        '',
        '',
        'resume_click',
        '',
        '',
        '',
        '',
        VISIT_ID,
        '',
        '',
      ],
      [
        '/projects',
        '',
        '',
        '',
        'project_click',
        PROJECT_ID,
        'live',
        '',
        '',
        VISIT_ID,
        '',
        '',
      ],
      [
        '/projects',
        '',
        '',
        '',
        'contact_click',
        '',
        'linkedin',
        '',
        '',
        VISIT_ID,
        '',
        '',
      ],
    ])
  })

  it('posts to the path pages routes to the function', async () =>
  {
    const { trackAnalyticsEvent, sent } = await visit({
      href: `${SITE_ORIGIN}/`,
    })
    trackAnalyticsEvent({ type: 'page_view' })

    const { pathname } = new URL(sent[0].url)
    const routes = JSON.parse(
      readFileSync(new URL('../public/_routes.json', import.meta.url), 'utf8')
    ) as { include: string[]; exclude: string[] }

    expect(sent[0].method).toBe('POST')
    expect(routes.include).toContain(pathname)
    expect(routes.exclude).not.toContain(pathname)
    expect(
      existsSync(new URL(`../functions${pathname}.ts`, import.meta.url))
    ).toBe(true)
  })

  it.each([
    [`${SITE_ORIGIN}/`, 'internal'],
    ['android-app://com.linkedin.android/', 'com.linkedin.android'],
    ['https://www.google.com/search?q=private', 'google.com'],
    ['', 'direct/unknown'],
    ['not a url', 'direct/unknown'],
  ])('labels the referrer "%s" as %s', async (referrer, source) =>
  {
    const { trackAnalyticsEvent, sent } = await visit({
      href: `${SITE_ORIGIN}/`,
      referrer,
    })
    trackAnalyticsEvent({ type: 'page_view' })

    expect(sent).toHaveLength(1)
    expect(sent[0].url).not.toContain('private')
    expect(send(sent[0]).blobs).toEqual([
      [
        '/',
        'US',
        'PA',
        'Pittsburgh',
        'page_view',
        '',
        '',
        source,
        'desktop',
        '',
        'Comcast Cable',
        '',
      ],
    ])
  })

  it('sends nothing for automation or a crawler user agent', async () =>
  {
    for (const visitor of [
      { webdriver: true },
      { userAgent: CRAWLER_USER_AGENT },
    ])
    {
      const { trackAnalyticsEvent, sent } = await visit({
        href: `${SITE_ORIGIN}/`,
        ...visitor,
      })
      trackAnalyticsEvent({ type: 'page_view' })

      expect(sent).toEqual([])
    }
  })

  it('holds a prerendered page view until the page is activated', async () =>
  {
    const { trackAnalyticsEvent, sent, activate } = await visit({
      href: `${SITE_ORIGIN}/`,
      prerendering: true,
    })
    trackAnalyticsEvent({ type: 'page_view' })

    expect(sent).toEqual([])

    activate()

    expect(sent.map((clientRequest) => send(clientRequest).blobs)).toEqual([
      [
        [
          '/',
          'US',
          'PA',
          'Pittsburgh',
          'page_view',
          '',
          '',
          'direct/unknown',
          'desktop',
          '',
          'Comcast Cable',
          '',
        ],
      ],
    ])
  })
})
