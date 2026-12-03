// src/sections/projects-archive/components/ProjectMobileCard.tsx
// mobile card view for project row

import { memo, type MouseEvent } from 'react'

import { ProjectLinks } from '~/shared/components/layout/ProjectLinks'
import { ProjectCollaborators } from '~/shared/components/projects/ProjectCollaborators'
import { ProjectTechnologies } from '~/shared/components/projects/ProjectTechnologies'
import { StatusCircle } from '~/shared/components/ui/StatusCircle'
import { useMediaQuery } from '~/shared/hooks/useMediaQuery'
import type { Project, ProjectId } from '~/shared/types'
import { BREAKPOINTS } from '~/shared/utils/breakpoints'
import { isBareContainerClick } from '~/shared/utils/interaction'
import type { ProjectViewModel } from '~/shared/utils/projectViewModel'
import { ExpandToggle } from '~/sections/projects-archive/components/ExpandToggle'

// props for mobile project card
interface ProjectMobileCardProps
{
  project: Project
  viewModel: ProjectViewModel
  expanded: boolean
  toggleRow: (id: ProjectId) => void
}

// mobile card view for project row
function ProjectMobileCardImpl({
  project,
  viewModel,
  expanded,
  toggleRow,
}: ProjectMobileCardProps)
{
  const onToggle = () => toggleRow(project.id)
  const onCardClick = (event: MouseEvent<HTMLElement>) =>
  {
    if (isBareContainerClick(event))
    {
      onToggle()
    }
  }
  const titleId = `${viewModel.detailsId}-summary-title`
  const maxVisibleTechnologies = useMediaQuery(BREAKPOINTS.wideCard) ? 5 : 2

  return (
    // card-wide tap is a pointer convenience; ExpandToggle is the accessible control
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <article
      className={`group flex cursor-pointer items-center gap-4 rounded-lg px-4 py-3 transition-[border-color,background-color] duration-200 hover:bg-[var(--card)]/50 ${expanded ? 'border border-[var(--accent)]/30 bg-[var(--card)]/50' : 'border border-[var(--border)] bg-[var(--card)]/30'}`}
      aria-labelledby={titleId}
      onClick={onCardClick}
    >
      {/* year sits beside the whole card, centered against its height */}
      <span className="shrink-0 text-sm font-medium font-mono text-[var(--muted)]">
        {viewModel.startYear}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3
            id={titleId}
            className="min-w-0 flex-1 text-lg font-semibold text-[var(--fg)] transition-colors duration-150 group-hover:text-[var(--accent)]"
          >
            {project.title}
          </h3>
          <span className="flex shrink-0">
            <ExpandToggle
              expanded={expanded}
              onToggle={onToggle}
              controlsId={viewModel.detailsId}
              title={project.title}
            />
          </span>
        </div>

        {project.collaborators && project.collaborators.length > 0 && (
          <ProjectCollaborators
            collaborators={project.collaborators}
            prefix="with "
            className="mt-0.5 block text-sm text-[var(--muted)]"
          />
        )}

        {/* links drop to their own line when status + pills + links don't fit */}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <div className="flex min-w-0 flex-auto items-center gap-2">
            <StatusCircle status={project.status} size={22} />
            <ProjectTechnologies
              technologies={project.technologies}
              maxVisible={maxVisibleTechnologies}
              size="xs"
              showRelatedProjects
              className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
            />
          </div>
          <ProjectLinks
            projectId={project.id}
            repoUrl={project.repoUrl}
            liveUrl={project.liveUrl}
            additionalLinks={project.additionalLinks}
            variant="icon"
            size="sm"
            className="ml-auto flex min-w-0 flex-wrap justify-end gap-x-3 gap-y-2"
            contextLabel={project.title}
          />
        </div>
      </div>
    </article>
  )
}

export const ProjectMobileCard = memo(ProjectMobileCardImpl)
