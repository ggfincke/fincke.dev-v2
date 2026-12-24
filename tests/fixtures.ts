// tests/fixtures.ts
// shared project & technology fixtures for the regression tests

import { projects } from '~/content/projects'
import type { TechnologyId } from '~/content/technologies'
import type { Project, ProjectId } from '~/shared/types'

// look up a project fixture by id; throw w/ a useful message on miss
export function getProjectFixture(id: ProjectId): Project
{
  const project = projects.find((p) => p.id === id)
  if (!project)
  {
    throw new Error(`getProjectFixture: no project with id "${id}"`)
  }
  return project
}

export const FEATURED_DEFAULT_PROJECT_IDS = [
  'swimmate-v2',
  'coral',
  'tierlistbuilder',
] as const

export const FEATURED_WITH_EXTRA_PROJECT_IDS = [
  ...FEATURED_DEFAULT_PROJECT_IDS,
  'mdx-preview-for-vs-code',
] as const

export const TECHNOLOGY_ALIAS_CASES: ReadonlyArray<
  readonly [alias: string, technologyId: TechnologyId]
> = [
  ['Postgres', 'postgresql'],
  ['Anthropic Claude', 'anthropic'],
  ['UIkit', 'uikit'],
  ['Hugging Face Transformers', 'transformers'],
]
