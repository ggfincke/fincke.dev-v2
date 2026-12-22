// src/sections/projects-archive/components/ProjectMeta.tsx
// status, dates, version, made for & collaborators of one project

import { ProjectCollaborators } from '~/shared/components/projects/ProjectCollaborators'
import { StatusLabel } from '~/shared/components/ui/StatusDot'
import type { Project } from '~/shared/types'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'

export function ProjectMeta({ project }: { project: Project })
{
  const { periodLabel, version } = getProjectViewModel(project)

  return (
    <div className="text-sm leading-6">
      <p className="flex flex-wrap items-center gap-x-5">
        <span className="text-[var(--fg)]">
          <StatusLabel status={project.status} />
        </span>
        <span>{periodLabel}</span>
        {version && <span>{version}</span>}
        <span>Made for {project.madeFor}</span>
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
  )
}
