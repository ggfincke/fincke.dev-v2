// tests/assetValidation.test.ts
// coverage for asset categorization & deployment metadata validation

import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { RESUME_PATH } from '~/content/assets'
import {
  createLocalFileReferenceMap,
  getPublicFileCategory,
  validateAssetInventory,
} from '~/scripts/lib/assetValidation'
import {
  extractJsonLdMetadataUrls,
  extractSitemapUrls,
  getContentInventory,
} from '~/scripts/lib/contentInventory'
import { PUBLIC_DIR } from '~/scripts/lib/paths'

describe('asset validation', () =>
{
  it('classifies ignored and orphan paths correctly', () =>
  {
    const inventory = getContentInventory()
    const referenceMap = createLocalFileReferenceMap(inventory.localFiles)

    expect(getPublicFileCategory('/assets/.DS_Store', referenceMap)).toBe(
      'ignored'
    )
    expect(
      getPublicFileCategory(
        '/assets/projects/images/example-unused.png',
        referenceMap
      )
    ).toBe('orphan')
  })

  it('keeps retained files distinct from runtime files', () =>
  {
    const inventory = getContentInventory()
    const result = validateAssetInventory(inventory)
    const publicFiles = new Map(
      result.classifiedPublicFiles.map((file) => [file.path, file])
    )

    expect(
      publicFiles.get('/assets/logos/brand/fincke-logo.svg')?.category
    ).toBe('retained')
    expect(
      publicFiles.get('/documents/garrett_fincke_resume.pdf')?.category
    ).toBe('runtime')
    expect(publicFiles.get('/robots.txt')?.category).toBe('deployment')
  })

  it('validates robots and sitemap against the shared public route manifest', () =>
  {
    const result = validateAssetInventory(getContentInventory())

    expect(result.robots.hasExpectedSitemapUrl).toBe(true)
    expect(result.sitemap.missingUrls).toEqual([])
    expect(result.sitemap.extraUrls).toEqual([])
    expect(result.orphaned).toEqual([])
  })

  it('redirects old resume urls to the current file', () =>
  {
    const rules = readFileSync(join(PUBLIC_DIR, '_redirects'), 'utf8')
      .split('\n')
      .map((line) => line.split(/\s+/))

    for (const name of ['resume', 'resume-master', 'resume-selected'])
    {
      expect(rules).toContainEqual([
        `/documents/${name}.pdf`,
        RESUME_PATH,
        '302',
      ])
    }
  })

  it('gives every pdf its own rule below the site-wide policy', () =>
  {
    const headers = readFileSync(join(PUBLIC_DIR, '_headers'), 'utf8')
    const belowSiteWide = headers.split('\n/*\n')[1]
    // a path only counts w/ both of its lines: drop the policy, then re-add
    // the framing rule
    const pdfRules = belowSiteWide.matchAll(
      /^(\S+\.pdf)\n {2}! Content-Security-Policy\n {2}Content-Security-Policy: frame-ancestors 'none'$/gm
    )
    const pdfFiles = validateAssetInventory(getContentInventory())
      .classifiedPublicFiles.map((file) => file.path)
      .filter((path) => path.endsWith('.pdf'))

    expect([...pdfRules].map(([, path]) => path).sort()).toEqual(
      pdfFiles.sort()
    )
  })
})

describe('content gates fail closed', () =>
{
  it('ignores a sitemap <loc> that only exists inside a comment', () =>
  {
    expect(
      extractSitemapUrls(
        '<urlset><!-- <url><loc>https://fincke.dev/</loc></url> --></urlset>'
      )
    ).toEqual([])
  })

  it('throws when index.html has no JSON-LD block', () =>
  {
    expect(() =>
      extractJsonLdMetadataUrls('<html><head></head></html>')
    ).toThrow(/ld\+json/)
  })

  it('reports a runtime reference to a directory as missing', () =>
  {
    const inventory = getContentInventory()
    const result = validateAssetInventory({
      ...inventory,
      localFiles: [
        ...inventory.localFiles,
        {
          path: '/assets/projects',
          normalizedPath: '/assets/projects',
          category: 'runtime',
          storage: 'public',
          sources: ['test'],
        },
      ],
    })

    expect(result.missing.map((file) => file.path)).toEqual([
      '/assets/projects',
    ])
  })
})
