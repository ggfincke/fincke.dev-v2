// src/sections/projects-archive/components/SortBar.tsx
// one quiet row of sort buttons above the project list

import { FOCUS_RING_CLASSES, cn } from '~/shared/utils/classNames'
import { ProjectIcon } from '~/sections/projects-archive/components/ProjectIcon'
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
  sortState: ProjectSortState | undefined
  onSort: (key?: ProjectSortKey) => void
}

export function SortBar({ sortState, onSort }: SortBarProps)
{
  return (
    <div
      role="group"
      aria-label="Sort by"
      className="flex flex-wrap items-center gap-x-0.5 pb-2 text-xs sm:text-sm lg:mb-1.5 lg:border-b lg:border-[var(--border)]/70 lg:px-4 min-[69rem]:gap-x-1"
    >
      <button
        type="button"
        aria-pressed={!sortState}
        onClick={() => onSort()}
        className={cn(
          'mr-1 inline-flex min-h-10 items-center gap-1 rounded-sm hover:text-[var(--yellow)] lg:min-h-8',
          !sortState && 'text-[var(--yellow)]',
          FOCUS_RING_CLASSES
        )}
      >
        <ProjectIcon name="star" size={15} /> Featured
      </button>
      {SORT_KEYS.map((key) => (
        <SortButton
          key={key}
          label={SORT_LABELS[key]}
          sortKey={key}
          active={sortState?.key === key}
          direction={sortState?.direction}
          onSort={onSort}
          className="min-h-10 rounded-sm px-1 whitespace-nowrap sm:px-1.5 lg:min-h-8 min-[69rem]:px-2"
        />
      ))}
    </div>
  )
}
