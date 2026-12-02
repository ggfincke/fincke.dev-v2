// src/sections/projects-archive/components/ProjectsTable.tsx
// comprehensive projects table w/ responsive card & table layouts

import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { getAllProjects } from '~/content/projects'
import { StaggeredItem } from '~/shared/components/layout/StaggeredItem'
import type { ProjectId } from '~/shared/types'
import { useMediaQuery } from '~/shared/hooks/useMediaQuery'
import { ANIMATION_DELAYS } from '~/shared/utils/animationConfig'
import { BREAKPOINTS } from '~/shared/utils/breakpoints'
import { useExpandableRows } from '~/sections/projects-archive/hooks/useExpandableRows'
import {
  compareProjects,
  nextSortState,
  parseSortParams,
  serializeSortParams,
  type ProjectSortKey,
} from '~/sections/projects-archive/utils/projectSort'
import { ProjectExpansionPanel } from '~/sections/projects-archive/components/ProjectExpansionPanel'
import { ProjectMobileCard } from '~/sections/projects-archive/components/ProjectMobileCard'
import { ProjectTableRow } from '~/sections/projects-archive/components/ProjectTableRow'
import {
  DesktopProjectDetails,
  MobileProjectDetails,
} from '~/sections/projects-archive/components/ProjectExpandedDetails'
import { SortableHeader } from '~/sections/projects-archive/components/SortableHeader'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'

export function ProjectsTable()
{
  const isDesktop = useMediaQuery(BREAKPOINTS.tabletQuery)
  const { toggleRow, isExpanded, hasOpened } = useExpandableRows<ProjectId>()
  // sort state lives in the URL so refresh/back/share preserve it
  const [searchParams, setSearchParams] = useSearchParams()
  const sortState = useMemo(() => parseSortParams(searchParams), [searchParams])
  // a sort moves rows in the DOM, which restarts their entrance animation from
  // opacity 0, so the first sort retires the first-load stagger
  const [entranceRetired, setEntranceRetired] = useState(false)

  const sortedProjects = useMemo(() =>
  {
    return [...getAllProjects()].sort((a, b) =>
      compareProjects(a, b, sortState)
    )
  }, [sortState])

  const handleSort = useCallback(
    (key: ProjectSortKey) =>
    {
      setEntranceRetired(true)
      setSearchParams(
        (current) =>
          serializeSortParams(
            current,
            nextSortState(parseSortParams(current), key)
          ),
        // sorting stays in place; only real route changes reset scroll
        { replace: true, preventScrollReset: true }
      )
    },
    [setSearchParams]
  )

  if (!isDesktop)
  {
    return (
      <div className="overflow-x-clip">
        <div className="space-y-4">
          {sortedProjects.map((project, index) =>
          {
            const expanded = isExpanded(project.id)
            const opened = hasOpened(project.id)
            const viewModel = getProjectViewModel(project)

            return (
              <StaggeredItem
                key={`mobile-project-${project.id}`}
                baseDelay={ANIMATION_DELAYS.projectsArchive.mobile.base}
                stepDelay={ANIMATION_DELAYS.projectsArchive.mobile.step}
                index={index}
                maxDelay={ANIMATION_DELAYS.projectsArchive.maxDelay}
              >
                <ProjectMobileCard
                  project={project}
                  viewModel={viewModel}
                  expanded={expanded}
                  toggleRow={toggleRow}
                />

                <ProjectExpansionPanel
                  expanded={expanded}
                  hasOpened={opened}
                  id={viewModel.detailsId}
                  label={viewModel.detailsLabel}
                >
                  <MobileProjectDetails
                    project={project}
                    viewModel={viewModel}
                  />
                </ProjectExpansionPanel>
              </StaggeredItem>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-clip">
      <table className="w-full table-fixed">
        <thead>
          <tr className="border-b-2 border-[var(--accent)]/20">
            <th className="text-left py-4 pl-4 pr-1 text-sm font-medium text-[var(--muted)] uppercase tracking-wider w-10">
              <span className="sr-only">Details</span>
            </th>
            <SortableHeader
              label="Year"
              sortKey="year"
              active={sortState.key === 'year'}
              direction={sortState.direction}
              onSort={handleSort}
              className="text-left pl-4 pr-4 w-[8%]"
            />
            <SortableHeader
              label="Project"
              sortKey="project"
              active={sortState.key === 'project'}
              direction={sortState.direction}
              onSort={handleSort}
              className="text-left pl-4 pr-2 w-[24%]"
            />
            <SortableHeader
              label="Status"
              sortKey="status"
              active={sortState.key === 'status'}
              direction={sortState.direction}
              onSort={handleSort}
              align="center"
              className="text-center px-4 w-[7%]"
            />
            <SortableHeader
              label="Made for"
              sortKey="madeFor"
              active={sortState.key === 'madeFor'}
              direction={sortState.direction}
              onSort={handleSort}
              className="text-left pl-4 pr-4 w-[12%]"
            />
            <th className="text-left py-4 pl-4 pr-4 text-sm font-medium text-[var(--muted)] uppercase tracking-wider">
              Built with
            </th>
            <th className="text-left py-4 pl-4 pr-4 w-[10%] text-sm font-medium text-[var(--muted)] uppercase tracking-wider">
              Links
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedProjects.flatMap((project, index) =>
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
    </div>
  )
}
