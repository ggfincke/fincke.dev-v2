// src/sections/projects-archive/components/StackedView.tsx
// featured cards, then the project list, for windows too narrow to split

import { PROJECTS_CONTENT } from '~/content/projects'
import type { Project, ProjectId } from '~/shared/types'
import { FeaturedCards } from '~/sections/projects-archive/components/FeaturedCards'
import { ProjectDialog } from '~/sections/projects-archive/components/ProjectDialog'
import { StackedRow } from '~/sections/projects-archive/components/ProjectRows'
import { SortBar } from '~/sections/projects-archive/components/SortBar'
import type { ProjectLinkProps } from '~/sections/projects-archive/hooks/useProjectSelection'
import type {
  ProjectSortKey,
  ProjectSortState,
} from '~/sections/projects-archive/utils/projectSort'

const FEATURED_HEADING_ID = 'featured-list-heading'
const LIST_HEADING_ID = 'project-list-heading'

// props for the stacked view
interface StackedViewProps
{
  projects: readonly Project[]
  openProject?: Project
  sortState: ProjectSortState
  onSort: (key: ProjectSortKey) => void
  getLink: (id: ProjectId) => ProjectLinkProps
  onClose: () => void
}

export function StackedView({
  projects,
  openProject,
  sortState,
  onSort,
  getLink,
  onClose,
}: StackedViewProps)
{
  return (
    <div className="mt-6 print:hidden">
      <section aria-labelledby={FEATURED_HEADING_ID}>
        <h2 id={FEATURED_HEADING_ID} className="sr-only">
          {PROJECTS_CONTENT.featuredHeading}
        </h2>
        <FeaturedCards getLink={getLink} />
      </section>

      <section aria-labelledby={LIST_HEADING_ID} className="mt-6">
        <h2 id={LIST_HEADING_ID} className="sr-only">
          {PROJECTS_CONTENT.archiveListHeading}
        </h2>
        <SortBar sortState={sortState} onSort={onSort} />
        <ul className="border-b border-[var(--border)]">
          {projects.map((project) => (
            <StackedRow
              key={project.id}
              project={project}
              link={getLink(project.id)}
              sortKey={sortState.key}
            />
          ))}
        </ul>
        <p className="mt-8 text-sm">{PROJECTS_CONTENT.archiveFooter}</p>
      </section>

      <ProjectDialog project={openProject} onClose={onClose} />
    </div>
  )
}
