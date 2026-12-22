// src/shared/components/ui/StatusDot.tsx
// project status dot for related projects in the skill tooltip

import type { ProjectStatus } from '~/shared/types'
import { statusConfig } from '~/shared/utils/statusConfig'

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
