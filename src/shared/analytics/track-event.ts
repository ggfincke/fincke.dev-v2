// src/shared/analytics/track-event.ts
// sends first-party portfolio analytics events

import {
  ANALYTICS_ENDPOINT,
  CRAWLER_USER_AGENT,
  buildAnalyticsQuery,
  type AnalyticsDeviceType,
  type AnalyticsEvent,
  type AnalyticsQuery,
} from '~/shared/analytics/events'
import {
  DIRECT_OR_UNKNOWN_SOURCE,
  INTERNAL_SOURCE,
  normalizeAnalyticsSource,
} from '~/shared/analytics/source'
import {
  SITE_ORIGIN,
  matchPublicRoute,
  type PublicRoutePath,
} from '~/shared/routing/publicRoutes'

// referrer schemes that can name a source; android apps & chrome custom tabs
// send android-app://<package>/
const REFERRER_PROTOCOLS = ['https:', 'http:', 'android-app:']

// opening any page w/ ?notrack stops this browser sending; ?notrack=0 undoes it
const OPT_OUT_KEY = 'analytics-opt-out'

// one id per tab, so a visit's reloads, route changes & clicks group together
const VISIT_KEY = 'analytics-visit'

// capture the original landing source before the router can change the url
const landingSource =
  typeof window === 'undefined' ? undefined : getLandingSource()
const isOptedOut = typeof window === 'undefined' ? false : getOptOut()

// * runs at import on every origin, so a throw here would blank the page
function getLandingSource()
{
  try
  {
    return resolveLandingSource()
  }
  catch
  {
    return DIRECT_OR_UNKNOWN_SOURCE
  }
}

function resolveLandingSource()
{
  const campaignSource = normalizeAnalyticsSource(
    new URLSearchParams(window.location.search).get('utm_source')
  )
  if (campaignSource)
  {
    return campaignSource
  }

  if (!document.referrer)
  {
    return DIRECT_OR_UNKNOWN_SOURCE
  }

  const referrer = new URL(document.referrer)
  const source = REFERRER_PROTOCOLS.includes(referrer.protocol)
    ? normalizeAnalyticsSource(referrer.hostname.replace(/\.$/, ''))
    : undefined
  // a dotless host (localhost, an intranet name) says nothing about the source
  if (!source?.includes('.'))
  {
    return DIRECT_OR_UNKNOWN_SOURCE
  }

  return source === window.location.hostname ? INTERNAL_SOURCE : source
}

// storage can be missing or throw (privacy modes), so ?notrack still covers
// this load when the write fails
function getOptOut()
{
  let turnedOn = false
  try
  {
    const notrack = new URLSearchParams(window.location.search).get('notrack')
    turnedOn = notrack !== null && notrack !== '0'
    if (notrack !== null)
    {
      if (turnedOn)
      {
        window.localStorage.setItem(OPT_OUT_KEY, '1')
      }
      else
      {
        window.localStorage.removeItem(OPT_OUT_KEY)
      }

      // * after the save on purpose: a failed save throws past this, so ?notrack
      // stays in the url, the only place left to keep the opt-out for a reload
      dropOptOutParam()
    }

    return turnedOn || window.localStorage.getItem(OPT_OUT_KEY) !== null
  }
  catch
  {
    return turnedOn
  }
}

// a saved choice leaves the address bar, so a copied link can't opt out others.
// the history state goes back in as is; react router keeps its own there
function dropOptOutParam()
{
  const url = new URL(window.location.href)
  url.searchParams.delete('notrack')
  window.history.replaceState(window.history.state, '', url)
}

// get-or-create at send time; undefined when storage or crypto is missing or
// throws, & the event goes out w/o a visit
function getVisitId()
{
  try
  {
    let visit = window.sessionStorage.getItem(VISIT_KEY)
    if (!visit)
    {
      visit = crypto.randomUUID()
      window.sessionStorage.setItem(VISIT_KEY, visit)
    }

    return visit
  }
  catch
  {
    return undefined
  }
}

function isAutomatedVisit()
{
  return navigator.webdriver || CRAWLER_USER_AGENT.test(navigator.userAgent)
}

function getDeviceType(): AnalyticsDeviceType
{
  const { userAgent, maxTouchPoints } = navigator
  const isMacintosh = /\bMacintosh\b/i.test(userAgent)

  // ipados can send a macintosh user agent in desktop mode
  if (
    /\b(iPad|Tablet|PlayBook|Kindle)\b/i.test(userAgent) ||
    (isMacintosh && maxTouchPoints > 1)
  )
  {
    return 'tablet'
  }

  if (/\b(iPhone|iPod|Windows Phone|Mobile|Mobi)\b/i.test(userAgent))
  {
    return 'mobile'
  }

  if (/\bAndroid\b/i.test(userAgent))
  {
    return 'tablet'
  }

  if (isMacintosh || /\b(Windows NT|X11|Linux|CrOS)\b/i.test(userAgent))
  {
    return 'desktop'
  }

  return 'unknown'
}

export function getAnalyticsPagePath(
  pathname: string
): PublicRoutePath | undefined
{
  return matchPublicRoute(pathname)?.path
}

// * analytics must never break rendering: the root layout effect calls this,
// so anything thrown while sending is dropped along w/ the event
export function trackAnalyticsEvent(
  event: AnalyticsEvent,
  pagePath?: PublicRoutePath
)
{
  try
  {
    sendAnalyticsEvent(
      event,
      pagePath ?? getAnalyticsPagePath(window.location.pathname)
    )
  }
  catch
  {
    // counts are directional, so a lost event is fine
  }
}

function sendAnalyticsEvent(
  event: AnalyticsEvent,
  pagePath: PublicRoutePath | undefined
)
{
  if (
    !import.meta.env.PROD ||
    isOptedOut ||
    window.location.origin !== SITE_ORIGIN ||
    !pagePath ||
    isAutomatedVisit()
  )
  {
    return
  }

  // a prerender that is never shown counts nothing; the event goes out once
  // the visitor activates the page (prerendering isn't in ts's dom lib yet)
  if ('prerendering' in document && document.prerendering)
  {
    document.addEventListener(
      'prerenderingchange',
      () => trackAnalyticsEvent(event, pagePath),
      { once: true }
    )
    return
  }

  const query: AnalyticsQuery = {
    path: pagePath,
    event: event.type,
    visit: getVisitId(),
  }
  if (event.type === 'page_view')
  {
    query.source = landingSource
    query.device = getDeviceType()
  }
  else if (event.type === 'project_click')
  {
    query.project = event.projectId
    query.destination = event.destination
  }
  else if (event.type === 'contact_click')
  {
    query.destination = event.destination
  }

  // cookies go along because the pass from a solved cloudflare challenge is one,
  // & w/o it the edge can challenge this request too
  void fetch(`${ANALYTICS_ENDPOINT}?${buildAnalyticsQuery(query)}`, {
    method: 'POST',
    credentials: 'same-origin',
    referrerPolicy: 'no-referrer',
    keepalive: true,
  }).catch(() => undefined)
}
