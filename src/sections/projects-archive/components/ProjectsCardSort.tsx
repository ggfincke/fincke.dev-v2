// src/sections/projects-archive/components/ProjectsCardSort.tsx
// row of sort buttons above the card layout, which has no column headers

import { useId } from 'react'

import { cn } from '~/shared/utils/classNames'
import { SortButton } from '~/sections/projects-archive/components/SortableHeader'
import {
  SORT_KEYS,
  SORT_LABELS,
  type ProjectSortKey,
  type ProjectSortState,
} from '~/sections/projects-archive/utils/projectSort'

// props for the card sort row
interface ProjectsCardSortProps
{
  sortState: ProjectSortState
  onSort: (key: ProjectSortKey) => void
}

export function ProjectsCardSort({ sortState, onSort }: ProjectsCardSortProps)
{
  const labelId = useId()

  // the left padding keeps the focus ring of a wrapped button inside the clip
  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="mb-4 flex flex-wrap items-center gap-1 pl-0.5 text-xs print:hidden"
    >
      <span id={labelId} className="mr-1 text-[var(--muted)]">
        Sort by
      </span>
      {SORT_KEYS.map((key) =>
      {
        const active = sortState.key === key

        return (
          <SortButton
            key={key}
            label={SORT_LABELS[key]}
            sortKey={key}
            active={active}
            direction={sortState.direction}
            onSort={onSort}
            className={cn(
              'min-h-8 rounded-md border px-1.5',
              active
                ? 'border-[var(--accent)]/30 bg-[var(--card)]/50'
                : 'border-[var(--border)]'
            )}
          />
        )
      })}
    </div>
  )
}
