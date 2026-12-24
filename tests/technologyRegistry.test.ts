// tests/technologyRegistry.test.ts
// critical coverage for the canonical technology registry

import { describe, expect, it } from 'vitest'

import {
  getTechnology,
  getTechnologyIds,
  getTechnologyTerms,
  resolveTechnologyId,
} from '~/content/technologies'

import { TECHNOLOGY_ALIAS_CASES } from '~/tests/fixtures'

describe('technology registry', () =>
{
  it('keeps ids, labels, and aliases unique', () =>
  {
    const technologyIds = getTechnologyIds()
    const labels = technologyIds.map(
      (technologyId) => getTechnology(technologyId).label
    )
    const seenTerms = new Set<string>()

    expect(new Set(technologyIds).size).toBe(technologyIds.length)
    expect(new Set(labels).size).toBe(labels.length)

    for (const technologyId of technologyIds)
    {
      for (const term of getTechnologyTerms(technologyId))
      {
        const normalizedTerm = term.toLowerCase()

        expect(
          seenTerms.has(normalizedTerm),
          `duplicate technology term: ${term}`
        ).toBe(false)

        seenTerms.add(normalizedTerm)
      }
    }
  })

  it('resolves canonical aliases used by authored content', () =>
  {
    for (const [alias, technologyId] of TECHNOLOGY_ALIAS_CASES)
    {
      expect(resolveTechnologyId(alias)).toBe(technologyId)
    }
  })
})
