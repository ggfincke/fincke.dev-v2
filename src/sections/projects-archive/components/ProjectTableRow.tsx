// src/sections/projects-archive/components/ProjectTableRow.tsx
// desktop table row for project

import { memo, type MouseEvent } from 'react'

import { ProjectLinks } from '~/shared/components/layout/ProjectLinks'
import { ProjectIdentity } from '~/shared/components/projects/ProjectIdentity'
import { ProjectTechnologies } from '~/shared/components/projects/ProjectTechnologies'
import { StatusCircle } from '~/shared/components/ui/StatusCircle'
import type { Project, ProjectId } from '~/shared/types'
import {
  ANIMATION_DELAYS,
  getStaggerProps,
} from '~/shared/utils/animationConfig'
import { cn } from '~/shared/utils/classNames'
import { isBareContainerClick } from '~/shared/utils/interaction'
import type { ProjectViewModel } from '~/shared/utils/projectViewModel'
import { ExpandToggle } from '~/sections/projects-archive/components/ExpandToggle'

// props for project table row
interface ProjectTableRowProps
{
  project: Project
  viewModel: ProjectViewModel
  expanded: boolean
  toggleRow: (id: ProjectId) => void
  // position in the first-load entrance stagger; omitted once it has played
  staggerIndex?: number
}

// desktop table row for project
function ProjectTableRowImpl({
  project,
  viewModel,
  expanded,
  toggleRow,
  staggerIndex,
}: ProjectTableRowProps)
{
  const onToggle = () => toggleRow(project.id)
  // whole-row click is a pointer convenience; nested controls keep their own
  const onRowClick = (event: MouseEvent<HTMLElement>) =>
  {
    if (isBareContainerClick(event))
    {
      onToggle()
    }
  }
  const stagger =
    staggerIndex === undefined
      ? undefined
      : getStaggerProps(
          ANIMATION_DELAYS.projectsArchive.desktop.base,
          ANIMATION_DELAYS.projectsArchive.desktop.step,
          staggerIndex,
          ANIMATION_DELAYS.projectsArchive.maxDelay
        )

  return (
    <tr
      className={cn(
        'group/row cursor-pointer transition-colors hover:bg-[var(--card)]/40',
        stagger?.className,
        expanded ? 'border-b-0' : 'border-b border-[var(--border)]'
      )}
      style={stagger?.style}
      onClick={onRowClick}
    >
      {/* the hover bar sits on the first cell; safari skips inset shadows on rows */}
      <td className="py-4 pl-4 pr-1 group-hover/row:shadow-[inset_3px_0_0_var(--accent)]">
        <ExpandToggle
          expanded={expanded}
          onToggle={onToggle}
          controlsId={viewModel.detailsId}
          title={project.title}
        />
      </td>
      <td className="py-4 pl-4 pr-4 text-[var(--muted)]/70 font-mono text-sm">
        {viewModel.startYear}
      </td>
      <td className="py-4 pl-4 pr-2">
        <ProjectIdentity
          title={project.title}
          collaborators={project.collaborators}
          variant="archive"
          titleAs="h3"
          titleClassName="font-semibold text-[var(--white)] text-base"
          collaboratorsClassName="mt-0.5 block text-sm text-[var(--muted)]"
        />
      </td>
      <td className="py-4 px-4 text-center">
        <StatusCircle status={project.status} size={28} />
      </td>
      <td className="py-4 pl-4 pr-4 text-[var(--muted)]">{project.madeFor}</td>
      <td className="py-4 pl-4 pr-4">
        <ProjectTechnologies
          technologies={project.technologies}
          maxVisible={3}
          size="xs"
          showRelatedProjects
          className="flex flex-wrap gap-2 items-center max-w-md"
        />
      </td>
      <td className="py-4 pl-4 pr-4 opacity-60 group-hover/row:opacity-100 has-focus-visible:opacity-100 transition-opacity">
        <ProjectLinks
          projectId={project.id}
          repoUrl={project.repoUrl}
          liveUrl={project.liveUrl}
          additionalLinks={project.additionalLinks}
          variant="icon"
          className="flex flex-wrap gap-x-4 gap-y-2"
          contextLabel={project.title}
        />
      </td>
    </tr>
  )
}

export const ProjectTableRow = memo(ProjectTableRowImpl)
