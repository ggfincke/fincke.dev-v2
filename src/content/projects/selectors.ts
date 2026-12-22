// src/content/projects/selectors.ts
// filtering utilities for project data

import type { TechnologyId } from '~/content/technologies'
import type { Project } from '~/shared/types'
import { projects } from '~/content/projects/all'

const FEATURED_PROJECTS = Object.freeze(
  projects
    .filter((project) => Boolean(project.feature))
    .sort((left, right) =>
    {
      return (left.feature?.order ?? 0) - (right.feature?.order ?? 0)
    })
)

const DEFAULT_FEATURED_PROJECTS = Object.freeze(
  FEATURED_PROJECTS.filter((project) => project.feature?.tier === 'default')
)

// default-tier entries, or all of them where the list has room to run longer
export const getFeaturedProjects = (
  includeExtra = false
): readonly Project[] =>
{
  return includeExtra ? FEATURED_PROJECTS : DEFAULT_FEATURED_PROJECTS
}

export const getAllProjects = (): readonly Project[] =>
{
  return projects
}

// reverse index: technology id -> projects that use it
const PROJECTS_BY_TECHNOLOGY: ReadonlyMap<TechnologyId, readonly Project[]> =
  (() =>
  {
    const index = new Map<TechnologyId, Project[]>()
    for (const project of projects)
    {
      for (const technologyId of project.technologies)
      {
        let bucket = index.get(technologyId)
        if (!bucket)
        {
          bucket = []
          index.set(technologyId, bucket)
        }
        bucket.push(project)
      }
    }
    for (const projectList of index.values())
    {
      Object.freeze(projectList)
    }

    return index
  })()

const EMPTY_PROJECT_LIST: readonly Project[] = Object.freeze([])

// projects using a canonical technology id; O(1) via the precomputed index
export const getProjectsByTechnology = (
  technologyId: TechnologyId
): readonly Project[] =>
{
  return PROJECTS_BY_TECHNOLOGY.get(technologyId) ?? EMPTY_PROJECT_LIST
}
