// src/sections/projects-archive/components/SplitView.tsx
// project list beside the selected project

import { useLayoutEffect, useRef } from 'react'

import { PROJECTS_CONTENT } from '~/content/projects'
import type { Project, ProjectId } from '~/shared/types'
import { FOCUS_RING_CLASSES, cn } from '~/shared/utils/classNames'
import { ProjectDetail } from '~/sections/projects-archive/components/ProjectDetail'
import { SplitRow } from '~/sections/projects-archive/components/ProjectRows'
import { SortBar } from '~/sections/projects-archive/components/SortBar'
import { useListKeys } from '~/sections/projects-archive/hooks/useListKeys'
import type { ProjectLinkProps } from '~/sections/projects-archive/hooks/useProjectSelection'
import type {
  ProjectSortKey,
  ProjectSortState,
} from '~/sections/projects-archive/utils/projectSort'

const LIST_HEADING_ID = 'project-list-heading'
const PANE_TITLE_ID = 'project-pane-title'

// props for the split view
interface SplitViewProps
{
  projects: readonly Project[]
  openProject: Project
  sortState: ProjectSortState | undefined
  onSort: (key?: ProjectSortKey) => void
  getLink: (id: ProjectId) => ProjectLinkProps
}

// scroll by hand since scrollIntoView also moves the point chrome's next Tab starts from
function revealCurrentRow(scroller: HTMLElement)
{
  const row = scroller.querySelector<HTMLElement>('[aria-current]')
  if (!row)
  {
    return
  }

  const atBottom = row.offsetTop + row.offsetHeight - scroller.clientHeight
  const atTop = row.offsetTop
  scroller.scrollTop = Math.min(Math.max(scroller.scrollTop, atBottom), atTop)
}

function ProjectList({
  projects,
  openProject,
  sortState,
  onSort,
  getLink,
}: SplitViewProps)
{
  const scrollerRef = useRef<HTMLDivElement>(null)
  useListKeys(scrollerRef)

  // a deep link, a card or a sort can leave the current row out of view
  useLayoutEffect(() =>
  {
    if (scrollerRef.current)
    {
      revealCurrentRow(scrollerRef.current)
    }
  }, [openProject, sortState])

  return (
    <section
      aria-labelledby={LIST_HEADING_ID}
      className="-ml-4 flex min-h-0 flex-col"
    >
      <h2 id={LIST_HEADING_ID} className="sr-only">
        {PROJECTS_CONTENT.archiveListHeading}
      </h2>
      <SortBar sortState={sortState} onSort={onSort} />
      {/* keep firefox from making the box a tab stop of its own */}
      <div
        ref={scrollerRef}
        tabIndex={-1}
        className="relative min-h-0 flex-1 overflow-y-auto pb-6 outline-none"
      >
        <ul>
          {projects.map((project) => (
            <SplitRow
              key={project.id}
              project={project}
              link={getLink(project.id)}
              sortKey={sortState?.key}
              current={project === openProject}
            />
          ))}
        </ul>
        <p className="px-4 pt-6 text-sm">{PROJECTS_CONTENT.archiveFooter}</p>
      </div>
    </section>
  )
}

export function SplitView(props: SplitViewProps)
{
  const { openProject } = props
  const paneRef = useRef<HTMLElement>(null)

  // every project starts at the top of the pane
  useLayoutEffect(() =>
  {
    paneRef.current?.scrollTo(0, 0)
  }, [openProject])

  return (
    <div className="mt-4 grid min-h-0 flex-1 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] grid-rows-[minmax(0,1fr)] print:hidden">
      <ProjectList {...props} />
      <section
        ref={paneRef}
        aria-labelledby={PANE_TITLE_ID}
        // a tab stop, so keys can scroll it
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className={cn(
          'min-h-0 overflow-y-auto border-l border-[var(--border)] pb-12 pl-10 focus-visible:ring-inset',
          FOCUS_RING_CLASSES
        )}
      >
        <ProjectDetail
          key={openProject.id}
          project={openProject}
          titleId={PANE_TITLE_ID}
        />
      </section>
    </div>
  )
}
