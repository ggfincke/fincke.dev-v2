// src/shared/components/ui/StatusDot.tsx
// colored project status dot, w/ or w/o its word

import type { ProjectStatus } from '~/shared/types'
import { statusConfig } from '~/shared/utils/statusConfig'

// props for both status forms
interface StatusProps
{
  status: ProjectStatus
}

// hidden from screen readers, so a dot on its own needs the word as sr-only
// text next to it. paper & high contrast modes would drop the fill
export function StatusDot({ status }: StatusProps)
{
  const { label, colorVar } = statusConfig[status]

  return (
    <span
      aria-hidden="true"
      title={label}
      className="inline-block size-2 shrink-0 rounded-full forced-color-adjust-none [print-color-adjust:exact]"
      style={{ backgroundColor: `var(${colorVar})` }}
    />
  )
}

// dot followed by the status word
export function StatusLabel({ status }: StatusProps)
{
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <StatusDot status={status} />
      {statusConfig[status].label}
    </span>
  )
}
