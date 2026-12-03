// src/shared/analytics/source.ts
// validates source labels shared by the browser & pages function

export const DIRECT_OR_UNKNOWN_SOURCE = 'direct/unknown'

// a document load whose referrer is this site, e.g. a link opened in a new tab
export const INTERNAL_SOURCE = 'internal'

const SOURCE_TAG = /^[a-z0-9][a-z0-9_-]{0,63}$/
const SOURCE_HOSTNAME =
  /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/

export function normalizeAnalyticsSource(value: string | null)
{
  // a leading www. is dropped so www.linkedin.com & linkedin.com are one source
  const source = value
    ?.trim()
    .toLowerCase()
    .replace(/^www\./, '')
  if (!source || source.length > 120)
  {
    return undefined
  }

  if (
    source === DIRECT_OR_UNKNOWN_SOURCE ||
    SOURCE_TAG.test(source) ||
    SOURCE_HOSTNAME.test(source)
  )
  {
    return source
  }

  return undefined
}
