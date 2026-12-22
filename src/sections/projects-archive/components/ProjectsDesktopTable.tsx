// src/sections/projects-archive/components/ProjectsDesktopTable.tsx
// sortable table layout of the projects archive for wide screens

import type { Project, ProjectId } from '~/shared/types'
import type {
  ProjectSortKey,
  ProjectSortState,
} from '~/sections/projects-archive/utils/projectSort'
import { ProjectExpansionPanel } from '~/sections/projects-archive/components/ProjectExpansionPanel'
import { ProjectTableRow } from '~/sections/projects-archive/components/ProjectTableRow'
import { DesktopProjectDetails } from '~/sections/projects-archive/components/ProjectExpandedDetails'
import { SortableHeader } from '~/sections/projects-archive/components/SortableHeader'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'

interface SortableColumn
{
  label: string
  sortKey: ProjectSortKey
  className: string
  align?: 'center'
}

// sortable header cells in column order, between the toggle & built-with cells
const SORTABLE_COLUMNS: readonly SortableColumn[] = [
  { label: 'Year', sortKey: 'year', className: 'text-left pl-4 pr-4 w-[8%]' },
  {
    label: 'Project',
    sortKey: 'project',
    className: 'text-left pl-4 pr-2 w-[24%]',
  },
  {
    label: 'Status',
    sortKey: 'status',
    align: 'center',
    className: 'text-center px-4 w-[7%]',
  },
  {
    label: 'Made for',
    sortKey: 'madeFor',
    className: 'text-left pl-4 pr-4 w-[12%]',
  },
]

// props for the desktop projects table
interface ProjectsDesktopTableProps
{
  projects: readonly Project[]
  isExpanded: (id: ProjectId) => boolean
  hasOpened: (id: ProjectId) => boolean
  toggleRow: (id: ProjectId) => void
  sortState: ProjectSortState
  onSort: (key: ProjectSortKey) => void
  // true once a sort or a layout swap has played; rows then skip the stagger
  entranceRetired: boolean
}

// one main row per project, followed by its expandable details row
export function ProjectsDesktopTable({
  projects,
  isExpanded,
  hasOpened,
  toggleRow,
  sortState,
  onSort,
  entranceRetired,
}: ProjectsDesktopTableProps)
{
  return (
    <table className="w-full table-fixed">
      <thead>
        <tr className="border-b-2 border-[var(--accent)]/20">
          <th className="text-left py-4 pl-4 pr-1 text-sm font-medium text-[var(--muted)] uppercase tracking-wider w-10">
            <span className="sr-only">Details</span>
          </th>
          {SORTABLE_COLUMNS.map((column) => (
            <SortableHeader
              key={column.sortKey}
              label={column.label}
              sortKey={column.sortKey}
              active={sortState.key === column.sortKey}
              direction={sortState.direction}
              onSort={onSort}
              align={column.align}
              className={column.className}
            />
          ))}
          <th className="text-left py-4 pl-4 pr-4 text-sm font-medium text-[var(--muted)] uppercase tracking-wider">
            Built with
          </th>
          <th className="text-left py-4 pl-4 pr-4 w-[10%] text-sm font-medium text-[var(--muted)] uppercase tracking-wider">
            Links
          </th>
        </tr>
      </thead>
      <tbody>
        {projects.flatMap((project, index) =>
        {
          const expanded = isExpanded(project.id)
          const opened = hasOpened(project.id)
          const viewModel = getProjectViewModel(project)

          const mainRow = (
            <ProjectTableRow
              key={`project-${project.id}`}
              project={project}
              viewModel={viewModel}
              expanded={expanded}
              toggleRow={toggleRow}
              staggerIndex={entranceRetired ? undefined : index}
            />
          )

          // a collapsed details row is an empty row to assistive tech
          const expandedRow = (
            <tr key={`expanded-${project.id}`} aria-hidden={!expanded}>
              <td colSpan={7} className="p-0">
                <ProjectExpansionPanel
                  expanded={expanded}
                  hasOpened={opened}
                  id={viewModel.detailsId}
                  label={viewModel.detailsLabel}
                >
                  <DesktopProjectDetails
                    project={project}
                    viewModel={viewModel}
                  />
                </ProjectExpansionPanel>
              </td>
            </tr>
          )

          return [mainRow, expandedRow]
        })}
      </tbody>
    </table>
  )
}
