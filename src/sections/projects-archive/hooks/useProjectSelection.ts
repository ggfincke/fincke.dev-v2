// src/sections/projects-archive/hooks/useProjectSelection.ts
// sort order & open project, both kept in the url

import { useMemo } from 'react'
import {
  useLocation,
  useNavigate,
  useSearchParams,
  type LinkProps,
} from 'react-router-dom'

import { getAllProjects } from '~/content/projects'
import { PROJECT_PARAM } from '~/shared/routing/projectPath'
import type { ProjectId } from '~/shared/types'
import {
  compareProjects,
  nextSortState,
  DEFAULT_PROJECT_SORT,
  getArchiveSort,
  serializeSortParams,
  type ProjectSortKey,
} from '~/sections/projects-archive/utils/projectSort'

export type ProjectLinkProps = Pick<
  LinkProps,
  'to' | 'replace' | 'state' | 'preventScrollReset'
>

// marks a history entry the phone list pushed, so closing can step back
interface DialogEntryState
{
  fromList: true
}

export function useProjectSelection()
{
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const sortState = useMemo(() => getArchiveSort(searchParams), [searchParams])

  const projects = useMemo(
    () =>
      [...getAllProjects()].sort((a, b) => compareProjects(a, b, sortState)),
    [sortState]
  )
  const openId = searchParams.get(PROJECT_PARAM)
  // undefined for a missing or unknown id
  const openProject = projects.find((project) => project.id === openId)

  // current params w/ another project open, or none
  function getSearchParams(id?: ProjectId): URLSearchParams
  {
    const next = new URLSearchParams(searchParams)
    if (id)
    {
      next.set(PROJECT_PARAM, id)
    }
    else
    {
      next.delete(PROJECT_PARAM)
    }
    return next
  }

  // beside the list a pick swaps the project in place, so Back leaves the page
  function getPaneLink(id: ProjectId): ProjectLinkProps
  {
    return {
      to: { search: getSearchParams(id).toString() },
      replace: true,
      preventScrollReset: true,
    }
  }

  // over the list it adds an entry, so Back closes the dialog
  function getDialogLink(id: ProjectId): ProjectLinkProps
  {
    return {
      to: { search: getSearchParams(id).toString() },
      state: { fromList: true } satisfies DialogEntryState,
      preventScrollReset: true,
    }
  }

  // a deep link has no list behind it, so that entry is cleared in place
  function closeDialog()
  {
    if ((location.state as DialogEntryState | null)?.fromList)
    {
      void navigate(-1)
      return
    }
    setSearchParams(getSearchParams(), {
      replace: true,
      preventScrollReset: true,
    })
  }

  function sort(key?: ProjectSortKey)
  {
    setSearchParams(
      key
        ? serializeSortParams(searchParams, nextSortState(sortState, key), true)
        : serializeSortParams(searchParams, DEFAULT_PROJECT_SORT),
      { replace: true, preventScrollReset: true }
    )
  }

  return {
    projects,
    openProject,
    sortState,
    getPaneLink,
    getDialogLink,
    closeDialog,
    sort,
  }
}
