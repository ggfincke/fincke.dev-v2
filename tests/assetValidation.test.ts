// tests/assetValidation.test.ts
// coverage for asset categorization & deployment metadata validation

import { describe, expect, it } from 'vitest'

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
