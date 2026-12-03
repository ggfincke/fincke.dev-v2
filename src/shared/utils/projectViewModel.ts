// src/shared/utils/projectViewModel.ts
// derive shared display metadata for project surfaces

import type { Project } from '~/shared/types'
import { formatDateSpan, getDateSpanStartYear } from '~/shared/utils/dateSpan'
import { getRepoRelease } from '~/shared/utils/githubReleases'

// shared display metadata for project layouts
export interface ProjectViewModel
{
  primaryHref?: string
  startYear: string
  periodLabel: string
  hasLinks: boolean
  hasMedia: boolean
  imagePath?: string
  imageWidth?: number
  imageHeight?: number
  detailsId: string
  detailsLabel: string
  imageAlt: string
  tagline?: string
  // badge version: the fetched release, else the authored one
  version?: string
}

// "Some sentence." + v1.2.3 -> "Some sentence (v1.2.3)."
function withVersion(tagline: string, version: string): string
{
  return tagline.endsWith('.')
    ? `${tagline.slice(0, -1)} (${version}).`
    : `${tagline} (${version})`
}

// project records are deep-frozen at the content boundary, so the view model
// is a pure function of stable input — cache it per project to keep memo'd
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
  const releaseVersion = getRepoRelease(project.repoUrl)
  // fetched release when the build resolved one, else the authored version
  const version = releaseVersion ?? project.version

  const viewModel: ProjectViewModel = {
    primaryHref: hasLinks ? (project.liveUrl ?? project.repoUrl) : undefined,
    startYear: getDateSpanStartYear(project.period),
    periodLabel: formatDateSpan(project.period),
    hasLinks,
    hasMedia,
    imagePath: hasMedia ? project.imagePath : undefined,
    imageWidth: hasMedia ? project.imageWidth : undefined,
    imageHeight: hasMedia ? project.imageHeight : undefined,
    detailsId: `project-details-${project.id}`,
    detailsLabel: `Details for ${project.title}`,
    imageAlt: project.imageAlt ?? `${project.title} screenshot`,
    tagline:
      project.tagline && project.version && version
        ? withVersion(project.tagline, version)
        : project.tagline,
    version,
  }

  VIEW_MODEL_CACHE.set(project, viewModel)
  return viewModel
}
