// src/sections/projects-archive/components/SortBar.tsx
// one quiet row of sort buttons above the project list

import { useId } from 'react'

import { SortButton } from '~/sections/projects-archive/components/SortButton'
import {
  SORT_KEYS,
  SORT_LABELS,
  type ProjectSortKey,
  type ProjectSortState,
} from '~/sections/projects-archive/utils/projectSort'

// props for the sort row
interface SortBarProps
{
  sortState: ProjectSortState
  onSort: (key: ProjectSortKey) => void
}

export function SortBar({ sortState, onSort }: SortBarProps)
{
  const labelId = useId()

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex flex-wrap items-center gap-x-1 pb-2 text-xs sm:text-sm lg:px-4"
    >
      <span id={labelId} className="mr-1">
        Sort by
      </span>
      {SORT_KEYS.map((key) => (
        <SortButton
          key={key}
          label={SORT_LABELS[key]}
          sortKey={key}
          active={sortState.key === key}
          direction={sortState.direction}
          onSort={onSort}
          className="min-h-10 rounded-sm px-1.5 lg:min-h-8 lg:px-2"
        />
      ))}
    </div>
  )
}
