// src/sections/projects-archive/components/SortButton.tsx
// click-to-sort button w/ direction arrows

import { useId } from 'react'

import { ChevronIcon } from '~/shared/components/ui/icons'
import { FOCUS_RING_CLASSES, cn } from '~/shared/utils/classNames'
import type {
  ProjectSortDirection,
  ProjectSortKey,
} from '~/sections/projects-archive/utils/projectSort'

// props for sort button
interface SortButtonProps
{
  label: string
  sortKey: ProjectSortKey
  active: boolean
  direction: ProjectSortDirection | undefined
  onSort: (key: ProjectSortKey) => void
  className?: string
}

// sort by one key; pressing the active one flips its direction
export function SortButton({
  label,
  sortKey,
  active,
  direction,
  onSort,
  className,
}: SortButtonProps)
{
  const hintId = useId()
  const directionLabel = direction === 'asc' ? 'ascending' : 'descending'

  return (
    <>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          'group/sort inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]',
          active ? 'text-[var(--accent)]' : 'text-[var(--muted)]',
          FOCUS_RING_CLASSES,
          className
        )}
        aria-describedby={hintId}
      >
        <span>{label}</span>
        <SortIndicator active={active} direction={direction} />
      </button>
      {/* the visible label stays the button's name; state rides along as a
          description */}
      <span id={hintId} hidden>
        {active ? `Sorted ${directionLabel}` : 'Sortable'}
      </span>
    </>
  )
}

// stacked chevrons; active arrow inherits the parent text color
function SortIndicator({
  active,
  direction,
}: {
  active: boolean
  direction: ProjectSortDirection | undefined
})
{
  const upActive = active && direction === 'asc'
  const downActive = active && direction === 'desc'
  const inactiveClass =
    'text-[var(--muted)]/50 group-hover/sort:text-[var(--muted)]/80'
  const iconClass = 'h-2.5 w-2.5 shrink-0 stroke-[2.75]'

  return (
    <span
      aria-hidden="true"
      className="inline-flex flex-col items-center leading-none"
    >
      <ChevronIcon
        size={10}
        direction="up"
        className={cn(iconClass, upActive ? 'text-current' : inactiveClass)}
      />
      <ChevronIcon
        size={10}
        direction="down"
        className={cn(
          '-mt-1',
          iconClass,
          downActive ? 'text-current' : inactiveClass
        )}
      />
    </span>
  )
}
