// src/sections/projects-archive/components/ProjectRows.tsx
// rows of the project list: compact beside the pane, roomier on their own

import { Link } from 'react-router-dom'

import { ProjectStatusIcon } from '~/sections/projects-archive/components/ProjectIcon'
import type { Project } from '~/shared/types'
import { FOCUS_RING_CLASSES, cn } from '~/shared/utils/classNames'
import { getDateSpanStartYear } from '~/shared/utils/dateSpan'
import { statusConfig } from '~/shared/utils/statusConfig'
import type { ProjectLinkProps } from '~/sections/projects-archive/hooks/useProjectSelection'
import type { ProjectSortKey } from '~/sections/projects-archive/utils/projectSort'

// the four picks keep their thumbnail in every sort order
function Thumbnail({ project }: { project: Project })
{
  const src = project.feature?.thumbnailPath ?? project.imagePath
  if (!project.feature || !src) return null

  return (
    <span
      style={{ backgroundColor: project.feature.thumbnailMat }}
      className="mt-0.5 flex h-11 w-17.5 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--border)] bg-[var(--card)] lg:mt-0"
    >
      <img
        src={src}
        alt=""
        style={{
          objectPosition: project.feature.thumbnailFocus,
          transformOrigin: project.feature.thumbnailFocus,
          scale: project.feature.thumbnailZoom,
        }}
        className={
          project.feature.thumbnailPath
            ? 'size-full object-cover'
            : 'size-11 rounded-[22%]'
        }
      />
    </span>
  )
}

// props for a project row
interface ProjectRowProps
{
  project: Project
  link: ProjectLinkProps
  sortKey: ProjectSortKey | undefined
}

function Year({ project }: { project: Project })
{
  return (
    <span className="text-right font-mono text-sm leading-6 text-[var(--muted)]">
      {getDateSpanStartYear(project.period)}
    </span>
  )
}

// value a status or made-for sort went by; the year & title already show
function getSortNote(
  project: Project,
  sortKey: ProjectSortKey | undefined
): string | undefined
{
  switch (sortKey)
  {
    case 'status':
      return statusConfig[project.status].label
    case 'madeFor':
      return project.madeFor
    default:
      return undefined
  }
}

// only the current row is a tab stop; useListKeys handles the rest
export function SplitRow({
  project,
  link,
  sortKey,
  current,
}: ProjectRowProps & { current: boolean })
{
  const note = getSortNote(project, sortKey)
  return (
    <li>
      <Link
        {...link}
        aria-current={current || undefined}
        tabIndex={current ? 0 : -1}
        className={cn(
          'group relative flex items-center gap-3.5 py-[0.675rem] pr-5 pl-4 transition-colors focus-visible:ring-inset',
          FOCUS_RING_CLASSES,
          current
            ? 'bg-[var(--accent)]/10 text-[var(--accent)] before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[var(--accent)] before:forced-color-adjust-none'
            : 'text-[var(--white)] hover:bg-[var(--card)]'
        )}
      >
        <Thumbnail project={project} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-center gap-3">
            <span className="flex-1 truncate text-[0.96875rem] leading-6 font-semibold transition-colors group-hover:text-[var(--accent)]">
              {project.title}
            </span>
            <ProjectStatusIcon status={project.status} />
            <Year project={project} />
          </span>
          <span className="flex items-baseline justify-between gap-2 text-sm leading-[1.35] text-[var(--muted)]">
            <span className="truncate">
              {project.summary ?? project.tagline}
            </span>
            {note && <span className="shrink-0 text-xs">{note}</span>}
          </span>
          {sortKey !== 'status' && (
            <span className="sr-only">
              {statusConfig[project.status].label}
            </span>
          )}
        </span>
      </Link>
    </li>
  )
}

// the phone list spells out each status & lets the title wrap
export function StackedRow({ project, link, sortKey }: ProjectRowProps)
{
  return (
    <li className="border-t border-[var(--border)]">
      <Link
        {...link}
        className={cn('group flex gap-3 rounded-sm py-3.5', FOCUS_RING_CLASSES)}
      >
        <Thumbnail project={project} />
        <span className="min-w-0 flex-1 wrap-anywhere">
          <span className="flex flex-wrap justify-between gap-x-2">
            <span className="leading-6 font-semibold text-[var(--white)] transition-colors group-hover:text-[var(--accent)]">
              {project.title}
            </span>
            <Year project={project} />
          </span>
          <span className="mt-1.5 block text-sm leading-[1.35]">
            {project.summary ?? project.tagline}
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-x-2 text-xs">
            <ProjectStatusIcon status={project.status} />
            {statusConfig[project.status].label}
            {sortKey === 'madeFor' && (
              <span className="ml-auto">{project.madeFor}</span>
            )}
          </span>
        </span>
      </Link>
    </li>
  )
}
