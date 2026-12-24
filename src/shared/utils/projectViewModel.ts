// src/shared/utils/projectViewModel.ts
// derive shared display metadata for project surfaces

import type { Project } from '~/shared/types'
import { formatDateSpan } from '~/shared/utils/dateSpan'
import { getRepoRelease } from '~/shared/utils/githubReleases'

// shared display metadata for project layouts
interface ProjectViewModel
{
  primaryHref?: string
  periodLabel: string
  imagePath?: string
  imageWidth?: number
  imageHeight?: number
  imageAlt: string
  // version shown w/ the details: the fetched release, else the authored one
  version?: string
}

// project records are deep-frozen at the content boundary, so the view model
// is a pure function of stable input; cache it per project to keep memo'd
// children stable across re-renders.
const VIEW_MODEL_CACHE = new WeakMap<Project, ProjectViewModel>()

// derive stable project view metadata from authored content
export function getProjectViewModel(project: Project): ProjectViewModel
{
  const cached = VIEW_MODEL_CACHE.get(project)

  if (cached)
  {
    return cached
  }

  const hasLinks = project.contentStatus.links.availability === 'available'
  const hasMedia = project.contentStatus.media.availability === 'available'

  const viewModel: ProjectViewModel = {
    primaryHref: hasLinks ? (project.liveUrl ?? project.repoUrl) : undefined,
    periodLabel: formatDateSpan(project.period),
    imagePath: hasMedia ? project.imagePath : undefined,
    imageWidth: hasMedia ? project.imageWidth : undefined,
    imageHeight: hasMedia ? project.imageHeight : undefined,
    imageAlt: project.imageAlt ?? `${project.title} screenshot`,
    version: getRepoRelease(project.repoUrl) ?? project.version,
  }

  VIEW_MODEL_CACHE.set(project, viewModel)
  return viewModel
}
