// src/sections/projects-archive/components/ProjectMeta.tsx
// project heading, status, dates, ownership & collaborators

import { ProjectCollaborators } from '~/shared/components/projects/ProjectCollaborators'
import type { Project } from '~/shared/types'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'
import { statusConfig } from '~/shared/utils/statusConfig'
import {
  ProjectIcon,
  ProjectStatusIcon,
} from '~/sections/projects-archive/components/ProjectIcon'

interface ProjectMetaProps
{
  project: Project
  titleId?: string
}

export function ProjectMeta({ project, titleId }: ProjectMetaProps)
{
  const { periodLabel, version } = getProjectViewModel(project)
  const isPrivate = project.contentStatus.links.availability === 'private'
  return (
    <>
      <div className="mb-2 flex flex-wrap items-baseline gap-x-3 print:mb-0">
        <h2
          id={titleId}
          className="text-[1.6875rem] leading-9 font-bold tracking-[-0.02em] text-balance wrap-anywhere text-[var(--white)] print:text-base"
        >
          {project.title}
        </h2>
        {version && (
          <span className="font-mono text-sm wrap-anywhere">{version}</span>
        )}
      </div>
      <div className="text-sm leading-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-0.5 min-[21rem]:max-sm:grid min-[21rem]:max-sm:grid-cols-[auto_1fr] min-[21rem]:max-sm:gap-x-5 sm:[&>span+span]:border-l sm:[&>span+span]:border-[var(--border)] sm:[&>span+span]:pl-4 sm:[&>span]:leading-4 sm:py-1">
          <span className="inline-flex items-center gap-2 text-[var(--fg)]">
            <ProjectStatusIcon status={project.status} />
            {statusConfig[project.status].label}
          </span>
          <span>{periodLabel}</span>
          <span className="min-[21rem]:max-sm:pl-[calc(16px+0.5rem)]">
            <span className="sr-only">Made for </span>
            {project.madeFor}
          </span>
          {isPrivate && (
            <span className="inline-flex items-center gap-1.5">
              <ProjectIcon name="lock" size={14} />
              Private repo
            </span>
          )}
        </p>
        {project.collaborators && (
          <p className="mt-1">
            <ProjectCollaborators
              collaborators={project.collaborators}
              prefix="with "
            />
          </p>
        )}
      </div>
    </>
  )
}
