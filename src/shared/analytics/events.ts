// src/shared/analytics/events.ts
// shared analytics event names, allowed dimensions & the request query contract

import type { PublicRoutePath } from '~/shared/routing/publicRoutes'
import type { ProjectId } from '~/shared/types/projects'

// pages routes this path to functions/api/analytics.ts via public/_routes.json
export const ANALYTICS_ENDPOINT = '/api/analytics'

export const ANALYTICS_EVENT_TYPES = [
  'page_view',
  'resume_click',
  'project_click',
  'contact_click',
] as const

export const PROJECT_LINK_DESTINATIONS = ['repo', 'live', 'extra'] as const

// same strings as SocialLinkIcon in ~/shared/types/home, so a social link can
// pass its icon straight through
export const CONTACT_LINK_DESTINATIONS = [
  'email',
  'phone',
  'github',
  'linkedin',
  'medium',
  'instagram',
  'twitter',
  'youtube',
] as const

export const ANALYTICS_DEVICE_TYPES = [
  'desktop',
  'mobile',
  'tablet',
  'unknown',
] as const

export type ProjectLinkDestination = (typeof PROJECT_LINK_DESTINATIONS)[number]
export type ContactLinkDestination = (typeof CONTACT_LINK_DESTINATIONS)[number]
export type AnalyticsDeviceType = (typeof ANALYTICS_DEVICE_TYPES)[number]

export type AnalyticsEvent =
  | { type: 'page_view' | 'resume_click' }
  | {
      type: 'project_click'
      projectId: ProjectId
      destination: ProjectLinkDestination
    }
  | { type: 'contact_click'; destination: ContactLinkDestination }

// automation & js-rendering crawlers aren't visitors; the browser skips them &
// the pages function flags them. short on purpose, this is not a bot database
export const CRAWLER_USER_AGENT = /bot|crawl|spider|headless|lighthouse/i

// one request's query fields; the property names are the wire keys
export interface AnalyticsQuery
{
  path: PublicRoutePath
  event: AnalyticsEvent['type']
  // project_click only
  project?: ProjectId
  // project_click & contact_click
  destination?: ProjectLinkDestination | ContactLinkDestination
  // page_view only
  source?: string
  device?: AnalyticsDeviceType
  // every event; the tab's visit id, left off when the browser can't keep one
  visit?: string
}

export type AnalyticsQueryKey = keyof AnalyticsQuery

// * the only spelling of the query keys; the browser writes them through
// buildAnalyticsQuery & the pages function reads them through readAnalyticsQuery
export const ANALYTICS_QUERY_KEYS = [
  'path',
  'event',
  'project',
  'destination',
  'source',
  'device',
  'visit',
] as const satisfies readonly AnalyticsQueryKey[]

// serializes the fields an event carries; unset fields are left off the url
export function buildAnalyticsQuery(query: AnalyticsQuery): URLSearchParams
{
  const params = new URLSearchParams()
  for (const key of ANALYTICS_QUERY_KEYS)
  {
    const value = query[key]
    if (value !== undefined)
    {
      params.set(key, value)
    }
  }

  return params
}

// raw values for every query key as the request sent them; null when absent
export function readAnalyticsQuery(
  params: URLSearchParams
): Record<AnalyticsQueryKey, string | null>
{
  return Object.fromEntries(
    ANALYTICS_QUERY_KEYS.map((key) => [key, params.get(key)])
  ) as Record<AnalyticsQueryKey, string | null>
}
