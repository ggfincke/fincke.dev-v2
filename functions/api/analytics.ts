// functions/api/analytics.ts
// records portfolio page views & clicks in analytics engine

import {
  ANALYTICS_DEVICE_TYPES,
  ANALYTICS_EVENT_TYPES,
  CONTACT_LINK_DESTINATIONS,
  CRAWLER_USER_AGENT,
  PROJECT_LINK_DESTINATIONS,
  readAnalyticsQuery,
  type AnalyticsQueryKey,
} from '../../src/shared/analytics/events'
import { normalizeAnalyticsSource } from '../../src/shared/analytics/source'
import {
  PUBLIC_ROUTES,
  SITE_ORIGIN,
} from '../../src/shared/routing/publicRoutes'
import { PROJECT_IDS } from '../../src/shared/types/projects'

type AnalyticsContext = {
  request: Request & {
    cf?: {
      country?: string | null
      regionCode?: string | null
      city?: string | null
      asOrganization?: string | null
    }
  }
  env: {
    PAGE_VIEWS?: {
      writeDataPoint(point: { blobs: string[] }): void
    }
  }
}

// one stored row by meaning; unset fields are written as empty blobs
interface AnalyticsRow
{
  path: string
  country?: string | null
  regionCode?: string | null
  city?: string | null
  event: string
  project?: string | null
  destination?: string | null
  source?: string | null
  device?: string | null
  visit?: string | null
  network?: string | null
  flag?: string
}

// crypto.randomUUID output; anything else is stored as an empty visit
const VISIT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

// * array order is the stored layout (blob1 to blob12) that existing rows &
// queries read by position, so never reorder; new fields go on the end
function buildAnalyticsBlobs(row: AnalyticsRow): string[]
{
  return [
    row.path,
    row.country ?? '',
    row.regionCode ?? '',
    row.city ?? '',
    row.event,
    row.project ?? '',
    row.destination ?? '',
    row.source ?? '',
    row.device ?? '',
    row.visit ?? '',
    row.network ?? '',
    row.flag ?? '',
  ]
}

// the client's crawler filter is easy to skip by posting here directly, so a
// request that doesn't look like a browser is still stored but marked
function getRequestFlag(userAgent: string | null)
{
  const isBrowser =
    userAgent?.startsWith('Mozilla/') && !CRAWLER_USER_AGENT.test(userAgent)

  return isBrowser ? '' : 'suspect'
}

// whether the event carries exactly the project & destination it takes
function hasValidTarget({
  event,
  project,
  destination,
}: Record<AnalyticsQueryKey, string | null>)
{
  if (event === 'project_click')
  {
    return (
      PROJECT_IDS.some((id) => id === project) &&
      PROJECT_LINK_DESTINATIONS.some((kind) => kind === destination)
    )
  }

  if (event === 'contact_click')
  {
    return (
      project === null &&
      CONTACT_LINK_DESTINATIONS.some((kind) => kind === destination)
    )
  }

  return project === null && destination === null
}

// pages calls onRequest only for methods w/o their own handler, so this
// answers everything except POST instead of falling through to the spa shell
export function onRequest(): Response
{
  return new Response(null, { status: 405, headers: { Allow: 'POST' } })
}

export function onRequestPost({ request, env }: AnalyticsContext): Response
{
  const url = new URL(request.url)
  if (
    url.origin !== SITE_ORIGIN ||
    request.headers.get('Origin') !== SITE_ORIGIN
  )
  {
    return new Response(null, { status: 403 })
  }

  const query = readAnalyticsQuery(url.searchParams)
  const { path, event, project, destination } = query
  if (
    !path ||
    !PUBLIC_ROUTES.some((route) => route.path === path) ||
    !event ||
    !ANALYTICS_EVENT_TYPES.some((type) => type === event) ||
    !hasValidTarget(query)
  )
  {
    return new Response(null, { status: 400 })
  }

  if (!env.PAGE_VIEWS)
  {
    return new Response(null, { status: 503 })
  }

  const isPageView = event === 'page_view'
  const geo = isPageView ? request.cf : undefined
  const source = isPageView ? normalizeAnalyticsSource(query.source) : undefined
  const device = isPageView ? query.device : null
  const deviceType = ANALYTICS_DEVICE_TYPES.find((type) => type === device)
  const visit = query.visit && VISIT_ID.test(query.visit) ? query.visit : null

  env.PAGE_VIEWS.writeDataPoint({
    blobs: buildAnalyticsBlobs({
      path,
      country: geo?.country,
      regionCode: geo?.regionCode,
      city: geo?.city,
      event,
      project,
      destination,
      source,
      device: deviceType,
      visit,
      network: geo?.asOrganization,
      flag: getRequestFlag(request.headers.get('User-Agent')),
    }),
  })

  return new Response(null, { status: 204 })
}
