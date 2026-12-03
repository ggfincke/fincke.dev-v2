// functions/api/analytics.ts
// records portfolio page views & clicks in analytics engine

import {
  ANALYTICS_DEVICE_TYPES,
  ANALYTICS_EVENT_TYPES,
  PROJECT_LINK_DESTINATIONS,
  readAnalyticsQuery,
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
}

// * array order is the stored layout (blob1 to blob9) that existing rows &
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
  ]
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
    !ANALYTICS_EVENT_TYPES.some((type) => type === event)
  )
  {
    return new Response(null, { status: 400 })
  }

  if (event === 'project_click')
  {
    if (
      !PROJECT_IDS.some((id) => id === project) ||
      !PROJECT_LINK_DESTINATIONS.some((kind) => kind === destination)
    )
    {
      return new Response(null, { status: 400 })
    }
  }
  else if (project !== null || destination !== null)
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
    }),
  })

  return new Response(null, { status: 204 })
}
