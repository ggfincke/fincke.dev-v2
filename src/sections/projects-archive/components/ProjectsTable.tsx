// src/sections/projects-archive/components/ProjectsTable.tsx
// comprehensive projects table w/ responsive card & table layouts

import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { getAllProjects } from '~/content/projects'
import type { ProjectId } from '~/shared/types'
import { useMediaQuery } from '~/shared/hooks/useMediaQuery'
import { BREAKPOINTS } from '~/shared/utils/breakpoints'
import { useExpandableRows } from '~/sections/projects-archive/hooks/useExpandableRows'
import {
  compareProjects,
  nextSortState,
  parseSortParams,
  serializeSortParams,
  type ProjectSortKey,
} from '~/sections/projects-archive/utils/projectSort'
import { ProjectsCardSort } from '~/sections/projects-archive/components/ProjectsCardSort'
import { ProjectsDesktopTable } from '~/sections/projects-archive/components/ProjectsDesktopTable'
import { ProjectsMobileList } from '~/sections/projects-archive/components/ProjectsMobileList'

export function ProjectsTable()
{
  const isDesktop = useMediaQuery(BREAKPOINTS.tabletQuery)
  const { toggleRow, isExpanded, hasOpened } = useExpandableRows<ProjectId>()
  // sort state lives in the URL so refresh/back/share preserve it
  const [searchParams, setSearchParams] = useSearchParams()
  const sortState = useMemo(() => parseSortParams(searchParams), [searchParams])
  // a sort moves rows & crossing the breakpoint mounts the other list; both
  // restart the entrance from opacity 0, so either one retires the stagger
  const [entranceRetired, setEntranceRetired] = useState(false)
  const [initialIsDesktop] = useState(isDesktop)
  if (!entranceRetired && isDesktop !== initialIsDesktop)
  {
    setEntranceRetired(true)
  }

  const sortedProjects = useMemo(() =>
  {
    return [...getAllProjects()].sort((a, b) =>
      compareProjects(a, b, sortState)
    )
  }, [sortState])

  function handleSort(key: ProjectSortKey)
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
  }

  return (
    <div className="overflow-x-clip">
      {isDesktop ? (
        <ProjectsDesktopTable
          projects={sortedProjects}
          isExpanded={isExpanded}
          hasOpened={hasOpened}
          toggleRow={toggleRow}
          sortState={sortState}
          onSort={handleSort}
          entranceRetired={entranceRetired}
        />
      ) : (
        <>
          <ProjectsCardSort sortState={sortState} onSort={handleSort} />
          <ProjectsMobileList
            projects={sortedProjects}
            isExpanded={isExpanded}
            hasOpened={hasOpened}
            toggleRow={toggleRow}
            entranceRetired={entranceRetired}
          />
        </>
      )}
    </div>
  )
}
