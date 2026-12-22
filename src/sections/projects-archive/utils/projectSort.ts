// src/sections/projects-archive/utils/projectSort.ts
// sort state, defaults, & comparators for the projects archive

import type { Project } from '~/shared/types'
import { getYearMonthValue } from '~/shared/utils/dateSpan'
import { statusConfig } from '~/shared/utils/statusConfig'

// single list of sort keys; the key union & the URL allowlist derive from it
export const SORT_KEYS = ['year', 'project', 'status', 'madeFor'] as const

export type ProjectSortKey = (typeof SORT_KEYS)[number]
export type ProjectSortDirection = 'asc' | 'desc'

// names on the sort buttons
export const SORT_LABELS: Record<ProjectSortKey, string> = {
  year: 'Year',
  project: 'Project',
  status: 'Status',
  madeFor: 'Made for',
}

export interface ProjectSortState
{
  key: ProjectSortKey
  direction: ProjectSortDirection
}

// newest first underneath the featured picks
export const DEFAULT_PROJECT_SORT: ProjectSortState = {
  key: 'year',
  direction: 'desc',
}

// direction a key starts w/ on first click
const DEFAULT_DIRECTIONS: Record<ProjectSortKey, ProjectSortDirection> = {
  year: 'desc',
  project: 'asc',
  status: 'asc',
  madeFor: 'asc',
}

function compareAscending(a: Project, b: Project, key: ProjectSortKey): number
{
  switch (key)
  {
    case 'year':
      return (
        getYearMonthValue(a.period.start) - getYearMonthValue(b.period.start)
      )
    case 'project':
      return a.title.localeCompare(b.title)
    case 'status':
      return statusConfig[a.status].rank - statusConfig[b.status].rank
    case 'madeFor':
      return a.madeFor.localeCompare(b.madeFor)
  }
}

export function compareProjects(
  a: Project,
  b: Project,
  state: ProjectSortState | undefined
): number
{
  if (!state)
  {
    const left = a.feature?.order
    const right = b.feature?.order
    if (left !== right) return (left ?? Infinity) - (right ?? Infinity)
    state = DEFAULT_PROJECT_SORT
  }

  const ascending = compareAscending(a, b, state.key)
  const primary = state.direction === 'asc' ? ascending : -ascending

  if (primary !== 0)
  {
    return primary
  }

  // stable, deterministic tiebreaker
  return a.title.localeCompare(b.title)
}

// determine the next sort state when a sort button is pressed
export function nextSortState(
  current: ProjectSortState | undefined,
  key: ProjectSortKey
): ProjectSortState
{
  if (current?.key === key)
  {
    return {
      key,
      direction: current.direction === 'asc' ? 'desc' : 'asc',
    }
  }

  return {
    key,
    direction: DEFAULT_DIRECTIONS[key],
  }
}

// URL search param names so refresh/back/share preserve the sort
const SORT_PARAM = 'sort'
const DIRECTION_PARAM = 'dir'

function isProjectSortKey(value: string | null): value is ProjectSortKey
{
  return SORT_KEYS.some((key) => key === value)
}

// an absent or invalid sort leaves the featured picks at the top
export function getArchiveSort(params: URLSearchParams)
{
  return isProjectSortKey(params.get(SORT_PARAM))
    ? parseSortParams(params)
    : undefined
}

// read sort state from URL params, falling back to the default
export function parseSortParams(params: URLSearchParams): ProjectSortState
{
  const key = params.get(SORT_PARAM)

  if (!isProjectSortKey(key))
  {
    return DEFAULT_PROJECT_SORT
  }

  const direction = params.get(DIRECTION_PARAM)

  return {
    key,
    direction:
      direction === 'asc' || direction === 'desc'
        ? direction
        : DEFAULT_DIRECTIONS[key],
  }
}

// an explicit Year descending sort must stay distinct from the curated order
export function serializeSortParams(
  params: URLSearchParams,
  state: ProjectSortState,
  explicit = false
): URLSearchParams
{
  const next = new URLSearchParams(params)

  if (
    !explicit &&
    state.key === DEFAULT_PROJECT_SORT.key &&
    state.direction === DEFAULT_PROJECT_SORT.direction
  )
  {
    next.delete(SORT_PARAM)
    next.delete(DIRECTION_PARAM)
    return next
  }

  next.set(SORT_PARAM, state.key)
  next.set(DIRECTION_PARAM, state.direction)
  return next
}
