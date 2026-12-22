// scripts/lib/contentInventory.ts
// canonical inventory of content links, local files, & deployment metadata

import { readFileSync } from 'fs'
import { join } from 'path'

import {
  DEPLOYMENT_PUBLIC_ASSETS,
  PUBLIC_RUNTIME_ASSETS,
  RETAINED_PUBLIC_ASSETS,
} from '~/content/assets/publicAssetInventory'
import { EDUCATION } from '~/content/education'
import { WORK_EXPERIENCE } from '~/content/experience'
import { SOCIAL_LINKS } from '~/content/home'
import { projects } from '~/content/projects'
import { ARTICLES } from '~/content/writing'
import type {
  PublicAssetCategory,
  PublicAssetReference,
  PublicAssetStorage,
} from '~/shared/types/assets'
import { REPO_ROOT } from '~/scripts/lib/paths'
import { SITE_ORIGIN } from '~/scripts/lib/siteManifest'

export interface ExternalUrlReference
{
  url: string
  normalizedUrl: string
  sources: string[]
}

export interface LocalFileReference
{
  path: string
  normalizedPath: string
  category: PublicAssetCategory
  storage: PublicAssetStorage
  sources: string[]
}

interface RawExternalUrlReference
{
  url: string
  source: string
}

interface IndexHtmlExternalAttributeSource
{
  tagName: 'link' | 'meta'
  matchAttribute: 'rel' | 'property' | 'name'
  matchValue: string
  urlAttribute: 'href' | 'content'
  source: string
}

export interface ContentInventory
{
  externalUrls: ExternalUrlReference[]
  localFiles: LocalFileReference[]
  robotsSitemapUrls: string[]
  sitemapUrls: string[]
}

const INDEX_HTML_EXTERNAL_ATTRIBUTE_SOURCES: ReadonlyArray<IndexHtmlExternalAttributeSource> =
  [
    {
      tagName: 'link',
      matchAttribute: 'rel',
      matchValue: 'canonical',
      urlAttribute: 'href',
      source: 'index.html canonical',
    },
    {
      tagName: 'meta',
      matchAttribute: 'property',
      matchValue: 'og:url',
      urlAttribute: 'content',
      source: 'index.html og:url',
    },
    {
      tagName: 'meta',
      matchAttribute: 'property',
      matchValue: 'og:image',
      urlAttribute: 'content',
      source: 'index.html og:image',
    },
    {
      tagName: 'meta',
      matchAttribute: 'name',
      matchValue: 'twitter:url',
      urlAttribute: 'content',
      source: 'index.html twitter:url',
    },
    {
      tagName: 'meta',
      matchAttribute: 'name',
      matchValue: 'twitter:image',
      urlAttribute: 'content',
      source: 'index.html twitter:image',
    },
  ]

function readTextFileIfExists(relativePath: string): string
{
  const filePath = join(REPO_ROOT, relativePath)

  try
  {
    return readFileSync(filePath, 'utf8')
  }
  catch (error)
  {
    if (
      error instanceof Error &&
      (error as NodeJS.ErrnoException).code === 'ENOENT'
    )
    {
      return ''
    }
    throw error
  }
}

function addSource(sources: string[], source: string)
{
  if (!sources.includes(source))
  {
    sources.push(source)
  }
}

export function normalizeExternalUrl(rawUrl: string): string
{
  const url = new URL(rawUrl)
  url.hash = ''
  return url.toString()
}

export function normalizeLocalPath(rawPath: string): string
{
  if (/^https?:\/\//i.test(rawPath))
  {
    return new URL(rawPath).pathname || '/'
  }

  const withoutLeadingSlash = rawPath.replace(/^\/+/, '')
  return `/${withoutLeadingSlash}`
}

function getSameOriginStaticPath(url: string): string | null
{
  const parsed = new URL(url)

  if (parsed.origin !== SITE_ORIGIN)
  {
    return null
  }

  const path = parsed.pathname || '/'
  const lastSegment = path.split('/').pop() ?? ''

  return lastSegment.includes('.') ? path : null
}

function addExternalReference(
  references: Map<string, ExternalUrlReference>,
  url: string,
  source: string
)
{
  const normalizedUrl = normalizeExternalUrl(url)
  const existing = references.get(normalizedUrl)

  if (existing)
  {
    addSource(existing.sources, source)
    return
  }

  references.set(normalizedUrl, {
    url: normalizedUrl,
    normalizedUrl,
    sources: [source],
  })
}

function addLocalReference(
  references: Map<string, LocalFileReference>,
  reference: PublicAssetReference
)
{
  const normalizedPath = normalizeLocalPath(reference.path)
  const existing = references.get(normalizedPath)

  if (existing)
  {
    if (
      existing.category !== reference.category ||
      existing.storage !== reference.storage
    )
    {
      throw new Error(
        `Conflicting local file reference for ${normalizedPath}: ` +
          `${existing.category}/${existing.storage} vs ` +
          `${reference.category}/${reference.storage}`
      )
    }

    addSource(existing.sources, reference.source)
    return
  }

  references.set(normalizedPath, {
    path: normalizedPath,
    normalizedPath,
    category: reference.category,
    storage: reference.storage,
    sources: [reference.source],
  })
}

function getTagAttribute(tag: string, name: string): string | undefined
{
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1]
}

function matchesTagAttribute(
  tag: string,
  name: string,
  expectedValue: string
): boolean
{
  return getTagAttribute(tag, name)?.toLowerCase() === expectedValue
}

function extractIndexHtmlTagReferences(indexHtml: string): {
  externalUrls: RawExternalUrlReference[]
  localFiles: PublicAssetReference[]
}
{
  const externalUrls: RawExternalUrlReference[] = []
  const localFiles: PublicAssetReference[] = []

  for (const match of indexHtml.matchAll(/<(link|meta)\b[^>]*>/gi))
  {
    const tag = match[0]
    const tagName = match[1]?.toLowerCase()

    if (tagName !== 'link' && tagName !== 'meta')
    {
      continue
    }

    for (const source of INDEX_HTML_EXTERNAL_ATTRIBUTE_SOURCES)
    {
      if (
        source.tagName !== tagName ||
        !matchesTagAttribute(tag, source.matchAttribute, source.matchValue)
      )
      {
        continue
      }

      const url = getTagAttribute(tag, source.urlAttribute)
      if (url)
      {
        externalUrls.push({ url, source: source.source })
      }
    }

    if (tagName !== 'link' || !matchesTagAttribute(tag, 'rel', 'icon'))
    {
      continue
    }

    const href = getTagAttribute(tag, 'href')
    if (!href)
    {
      continue
    }

    const path = normalizeLocalPath(href)
    localFiles.push({
      path,
      category: 'runtime',
      source: 'index.html favicon',
      storage: 'public',
    })
  }

  return { externalUrls, localFiles }
}

// drops comment bodies, incl. an unclosed one (it swallows the rest of the
// file), so commented-out markup never counts as live
function stripMarkupComments(markup: string): string
{
  return markup.replace(/<!--[\s\S]*?(?:-->|$)/g, '')
}

// every string in a JSON-LD tree, paired w/ the property that holds it
function* walkJsonLdStrings(
  value: unknown,
  key = ''
): Generator<[key: string, value: string]>
{
  if (typeof value === 'string')
  {
    yield [key, value]
  }
  else if (Array.isArray(value))
  {
    for (const item of value)
    {
      yield* walkJsonLdStrings(item, key)
    }
  }
  else if (value && typeof value === 'object')
  {
    for (const [childKey, child] of Object.entries(value))
    {
      yield* walkJsonLdStrings(child, childKey)
    }
  }
}

export function extractJsonLdMetadataUrls(
  indexHtml: string
): RawExternalUrlReference[]
{
  const scriptMatch = stripMarkupComments(indexHtml).match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i
  )

  // a missing or broken block must fail loudly; returning nothing would
  // silently drop these URLs from link health
  if (!scriptMatch?.[1])
  {
    throw new Error('index.html has no application/ld+json block')
  }

  let parsed: { sameAs?: unknown; url?: unknown }
  try
  {
    parsed = JSON.parse(scriptMatch[1]) as typeof parsed
  }
  catch (error)
  {
    const reason = error instanceof Error ? error.message : String(error)
    throw new Error(`index.html JSON-LD is not valid JSON: ${reason}`, {
      cause: error,
    })
  }

  const urls: RawExternalUrlReference[] = []

  if (typeof parsed.url === 'string')
  {
    urls.push({
      url: parsed.url,
      source: 'index.html json-ld url',
    })
  }

  if (Array.isArray(parsed.sameAs))
  {
    for (const value of parsed.sameAs)
    {
      if (typeof value === 'string')
      {
        urls.push({
          url: value,
          source: 'index.html json-ld sameAs',
        })
      }
    }
  }

  // site-local values anywhere in the tree (Person.image etc.) publish links
  // to this site's own files, so they join link health & the asset check
  for (const [key, value] of walkJsonLdStrings(parsed))
  {
    const isSiteLocal =
      URL.canParse(value) && new URL(value).origin === SITE_ORIGIN
    if (isSiteLocal && !urls.some((reference) => reference.url === value))
    {
      urls.push({ url: value, source: `index.html json-ld ${key}` })
    }
  }

  return urls
}

export function extractIndexHtmlReferences(indexHtml: string): {
  externalUrls: RawExternalUrlReference[]
  localFiles: PublicAssetReference[]
}
{
  const { externalUrls, localFiles } = extractIndexHtmlTagReferences(
    stripMarkupComments(indexHtml)
  )
  externalUrls.push(...extractJsonLdMetadataUrls(indexHtml))

  for (const reference of externalUrls)
  {
    const staticPath = getSameOriginStaticPath(reference.url)

    if (!staticPath)
    {
      continue
    }

    localFiles.push({
      path: staticPath,
      category: 'runtime',
      source: reference.source,
      storage: 'public',
    })
  }

  return { externalUrls, localFiles }
}

export function extractRobotsSitemapUrls(robotsTxt: string): string[]
{
  return [...robotsTxt.matchAll(/^Sitemap:\s*(\S+)\s*$/gim)].map(
    (match) => match[1]
  )
}

// comments are stripped first so a commented-out <loc> doesn't count as live
export function extractSitemapUrls(sitemapXml: string): string[]
{
  const liveXml = stripMarkupComments(sitemapXml)
  return [...liveXml.matchAll(/<loc>([^<]+)<\/loc>/gim)].map(
    (match) => match[1]
  )
}

// inventory is derived from static content; cache after first computation
let cachedInventory: ContentInventory | undefined

export function getContentInventory(): ContentInventory
{
  if (cachedInventory !== undefined)
  {
    return cachedInventory
  }
  cachedInventory = computeContentInventory()
  return cachedInventory
}

// repo, live, image, thumbnail & extra links of every project
function addProjectReferences(
  externalReferences: Map<string, ExternalUrlReference>,
  localReferences: Map<string, LocalFileReference>
)
{
  for (const project of projects)
  {
    if (project.repoUrl)
    {
      addExternalReference(
        externalReferences,
        project.repoUrl,
        `project repo: ${project.title}`
      )
    }

    if (project.liveUrl)
    {
      if (project.liveUrl.startsWith('/'))
      {
        addLocalReference(localReferences, {
          path: project.liveUrl,
          category: 'runtime',
          source: `project liveUrl: ${project.title}`,
          storage: 'public',
        })
      }
      else
      {
        addExternalReference(
          externalReferences,
          project.liveUrl,
          `project liveUrl: ${project.title}`
        )
      }
    }

    if (project.imagePath)
    {
      addLocalReference(localReferences, {
        path: project.imagePath,
        category: 'runtime',
        source: `project image: ${project.title}`,
        storage: 'public',
      })
    }

    if (project.feature?.thumbnailPath)
    {
      addLocalReference(localReferences, {
        path: project.feature.thumbnailPath,
        category: 'runtime',
        source: `featured thumbnail: ${project.title}`,
        storage: 'public',
      })
    }

    for (const link of project.additionalLinks ?? [])
    {
      addExternalReference(
        externalReferences,
        link.url,
        `project link: ${project.title} (${link.label})`
      )
    }
  }
}

// outbound links authored in the home, experience, education & writing content
function addContentLinkReferences(
  externalReferences: Map<string, ExternalUrlReference>
)
{
  for (const socialLink of SOCIAL_LINKS)
  {
    if (!('url' in socialLink) || !socialLink.url)
    {
      continue
    }

    addExternalReference(
      externalReferences,
      socialLink.url,
      `social: ${socialLink.label}`
    )
  }

  for (const job of WORK_EXPERIENCE)
  {
    if (!job.link)
    {
      continue
    }

    addExternalReference(
      externalReferences,
      job.link,
      `experience: ${job.company}`
    )
  }

  for (const school of EDUCATION)
  {
    if (!school.url)
    {
      continue
    }

    addExternalReference(
      externalReferences,
      school.url,
      `education: ${school.school}`
    )
  }

  for (const article of ARTICLES)
  {
    addExternalReference(
      externalReferences,
      article.url,
      `writing: ${article.title}`
    )
  }
}

// files the public asset inventory declares, whatever their category
function addAssetInventoryReferences(
  localReferences: Map<string, LocalFileReference>
)
{
  for (const reference of PUBLIC_RUNTIME_ASSETS)
  {
    addLocalReference(localReferences, reference)
  }

  for (const reference of RETAINED_PUBLIC_ASSETS)
  {
    addLocalReference(localReferences, reference)
  }

  for (const reference of DEPLOYMENT_PUBLIC_ASSETS)
  {
    addLocalReference(localReferences, reference)
  }
}

// head tags & JSON-LD of the index.html template
function addIndexHtmlReferences(
  externalReferences: Map<string, ExternalUrlReference>,
  localReferences: Map<string, LocalFileReference>
)
{
  // read plainly: a missing index.html must fail naming the file, not as a
  // missing JSON-LD block
  const indexHtml = readFileSync(join(REPO_ROOT, 'index.html'), 'utf8')
  const { externalUrls, localFiles } = extractIndexHtmlReferences(indexHtml)

  for (const reference of externalUrls)
  {
    addExternalReference(externalReferences, reference.url, reference.source)
  }

  for (const reference of localFiles)
  {
    addLocalReference(localReferences, reference)
  }
}

// sitemap URLs robots.txt declares; returned raw for the deployment check
function addRobotsReferences(
  externalReferences: Map<string, ExternalUrlReference>
): string[]
{
  const robotsTxt = readTextFileIfExists('public/robots.txt')
  const robotsSitemapUrls = extractRobotsSitemapUrls(robotsTxt)

  for (const sitemapUrl of robotsSitemapUrls)
  {
    addExternalReference(externalReferences, sitemapUrl, 'robots.txt sitemap')
  }

  return robotsSitemapUrls
}

// route URLs sitemap.xml lists; returned raw for the deployment check
function addSitemapReferences(
  externalReferences: Map<string, ExternalUrlReference>
): string[]
{
  const sitemapXml = readTextFileIfExists('public/sitemap.xml')
  const sitemapUrls = extractSitemapUrls(sitemapXml)

  for (const sitemapUrl of sitemapUrls)
  {
    addExternalReference(externalReferences, sitemapUrl, 'sitemap.xml route')
  }

  return sitemapUrls
}

// * call order is the order sources are listed per reference; keep it stable
function computeContentInventory(): ContentInventory
{
  const externalReferences = new Map<string, ExternalUrlReference>()
  const localReferences = new Map<string, LocalFileReference>()

  addProjectReferences(externalReferences, localReferences)
  addContentLinkReferences(externalReferences)
  addAssetInventoryReferences(localReferences)
  addIndexHtmlReferences(externalReferences, localReferences)
  const robotsSitemapUrls = addRobotsReferences(externalReferences)
  const sitemapUrls = addSitemapReferences(externalReferences)

  return {
    externalUrls: [...externalReferences.values()].sort((left, right) =>
      left.url.localeCompare(right.url)
    ),
    localFiles: [...localReferences.values()].sort((left, right) =>
      left.path.localeCompare(right.path)
    ),
    robotsSitemapUrls,
    sitemapUrls,
  }
}
