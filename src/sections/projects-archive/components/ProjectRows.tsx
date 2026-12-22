// src/sections/projects-archive/components/ProjectRows.tsx
// rows of the project list: compact beside the pane, roomier on their own

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { StatusDot, StatusLabel } from '~/shared/components/ui/StatusDot'
import type { Project } from '~/shared/types'
import { FOCUS_RING_CLASSES, cn } from '~/shared/utils/classNames'
import { getDateSpanStartYear } from '~/shared/utils/dateSpan'
import { statusConfig } from '~/shared/utils/statusConfig'
import type { ProjectLinkProps } from '~/sections/projects-archive/hooks/useProjectSelection'
import type { ProjectSortKey } from '~/sections/projects-archive/utils/projectSort'

interface SplitRowLinkProps
{
  link: ProjectLinkProps
  current: boolean
  className: string
  children: ReactNode
}

// arrow keys walk the rows (useListKeys), so only the current one is a tab stop
function SplitRowLink({
  link,
  current,
  className,
  children,
}: SplitRowLinkProps)
{
  return (
    <Link
      {...link}
      aria-current={current || undefined}
      tabIndex={current ? 0 : -1}
      className={cn(
        'group relative px-4 transition-colors focus-visible:ring-inset',
        FOCUS_RING_CLASSES,
        current
          ? 'bg-[var(--accent)]/10 text-[var(--accent)] before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[var(--accent)] before:forced-color-adjust-none'
          : 'text-[var(--white)] hover:bg-[var(--card)]',
        className
      )}
    >
      {children}
    </Link>
  )
}

// props for the featured row
interface FeaturedRowProps
{
  count: number
  link: ProjectLinkProps
  current: boolean
}

// first row, pinned while the projects scroll beneath it
export function FeaturedRow({ count, link, current }: FeaturedRowProps)
{
  return (
    <li className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]">
      <SplitRowLink
        link={link}
        current={current}
        className="flex items-center justify-between py-3"
      >
        <span className="font-semibold">Featured</span>
        <span className="text-sm">{count} projects</span>
      </SplitRowLink>
    </li>
  )
}

// props for a project row
interface ProjectRowProps
{
  project: Project
  link: ProjectLinkProps
  sortKey: ProjectSortKey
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
  sortKey: ProjectSortKey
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

// one project beside the pane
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
      <SplitRowLink
        link={link}
        current={current}
        className="grid grid-cols-[0.5rem_minmax(0,1fr)_auto] gap-x-3 py-2.5"
      >
        <span className="flex h-6 items-center">
          <StatusDot status={project.status} />
        </span>
        <span className="truncate leading-6 font-semibold transition-colors group-hover:text-[var(--accent)]">
          {project.title}
        </span>
        <Year project={project} />
        <span
          className={cn(
            'col-start-2 truncate text-sm leading-5 text-[var(--muted)]',
            !note && 'col-span-2'
          )}
        >
          {project.tagline}
        </span>
        {note && (
          <span className="text-right text-xs leading-5 text-[var(--muted)]">
            {note}
          </span>
        )}
        {sortKey !== 'status' && (
          <span className="sr-only">{statusConfig[project.status].label}</span>
        )}
      </SplitRowLink>
    </li>
  )
}

// one project in the plain list
export function StackedRow({ project, link, sortKey }: ProjectRowProps)
{
  return (
    <li className="border-t border-[var(--border)]">
      <Link
        {...link}
        className={cn(
          'group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded-sm py-4',
          FOCUS_RING_CLASSES
        )}
      >
        <span className="leading-6 font-semibold text-[var(--white)] transition-colors group-hover:text-[var(--accent)]">
          {project.title}
        </span>
        <Year project={project} />
        <span className="col-span-2 mt-1 line-clamp-2 text-sm leading-[1.375rem]">
          {project.tagline}
        </span>
        <span className="col-span-2 mt-2 flex justify-between text-xs leading-4">
          <StatusLabel status={project.status} />
          {sortKey === 'madeFor' && <span>{project.madeFor}</span>}
        </span>
      </Link>
    </li>
  )
}
