// tests/projectSort.test.ts
// lock archive sort order, first sort directions & the sort URL params

import { describe, expect, it } from 'vitest'

import type { Project } from '~/shared/types'
import {
  compareProjects,
  DEFAULT_PROJECT_SORT,
  nextSortState,
  parseSortParams,
  serializeSortParams,
} from '~/sections/projects-archive/utils/projectSort'

function minimalProject(
  overrides: Pick<Project, 'id' | 'title' | 'period'>
): Project
{
  return {
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'not-applicable' },
      media: { availability: 'not-applicable' },
    },
    bulletPoints: [],
    technologies: [],
    ...overrides,
  }
}

describe('compareProjects year sort', () =>
{
  // ongoing earlier start would win under latest-activity; start-based Year
  // desc must keep the later start first. same year & a title that sorts
  // first, so only the month can put them in order
  const ongoingEarlierStart = minimalProject({
    id: 'coral',
    title: 'Active Earlier',
    period: {
      start: { year: 2025, month: 1 },
      isCurrent: true,
    },
  })

  const completedLaterStart = minimalProject({
    id: 'loom',
    title: 'Completed Later',
    period: {
      start: { year: 2025, month: 6 },
      end: { year: 2025, month: 12 },
    },
  })

  it('orders Year desc by start month, not latest activity', () =>
  {
    const yearDesc = { key: 'year' as const, direction: 'desc' as const }

    expect(
      compareProjects(completedLaterStart, ongoingEarlierStart, yearDesc)
    ).toBeLessThan(0)
    expect(
      compareProjects(ongoingEarlierStart, completedLaterStart, yearDesc)
    ).toBeGreaterThan(0)
  })

  it('breaks Year ties by title', () =>
  {
    const alpha = minimalProject({
      id: 'beacon',
      title: 'Alpha',
      period: {
        start: { year: 2024, month: 5 },
      },
    })
    const beta = minimalProject({
      id: 'hopper',
      title: 'Beta',
      period: {
        start: { year: 2024, month: 5 },
      },
    })
    const yearDesc = { key: 'year' as const, direction: 'desc' as const }

    expect(compareProjects(alpha, beta, yearDesc)).toBeLessThan(0)
    expect(compareProjects(beta, alpha, yearDesc)).toBeGreaterThan(0)
  })
})

describe('nextSortState', () =>
{
  it('defaults Year to desc when switching columns', () =>
  {
    // from both directions, so neither keeping nor flipping the old one passes
    for (const direction of ['asc', 'desc'] as const)
    {
      expect(nextSortState({ key: 'project', direction }, 'year')).toEqual({
        key: 'year',
        direction: 'desc',
      })
    }
    expect(DEFAULT_PROJECT_SORT).toEqual({
      key: 'year',
      direction: 'desc',
    })
  })
})

describe('sort URL params', () =>
{
  it('round-trips a non-default sort & keeps unrelated params', () =>
  {
    const state = { key: 'madeFor' as const, direction: 'desc' as const }
    const params = serializeSortParams(new URLSearchParams('ref=resume'), state)

    expect(params.toString()).toBe('ref=resume&sort=madeFor&dir=desc')
    expect(parseSortParams(params)).toEqual(state)
  })

  it('drops both params at the default sort & keeps the rest', () =>
  {
    const params = serializeSortParams(
      new URLSearchParams('ref=resume&sort=madeFor&dir=desc'),
      DEFAULT_PROJECT_SORT
    )

    expect(params.toString()).toBe('ref=resume')
  })

  it('falls back on an unknown key or direction', () =>
  {
    expect(
      parseSortParams(new URLSearchParams('sort=__proto__&dir=up'))
    ).toEqual(DEFAULT_PROJECT_SORT)
    expect(parseSortParams(new URLSearchParams('sort=status&dir=up'))).toEqual({
      key: 'status',
      direction: 'asc',
    })
  })
})
