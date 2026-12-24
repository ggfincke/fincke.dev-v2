// src/sections/projects-archive/components/ProjectIcon.tsx
// outline icons for archive actions, statuses & technical topics

import type { ReactElement } from 'react'
import type { ProjectStatus, ProjectTopic } from '~/shared/types'
import { statusConfig } from '~/shared/utils/statusConfig'

type IconName = ProjectTopic['icon'] | ProjectStatus | 'star'

const ICONS: Record<IconName, ReactElement> = {
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v1" />
    </>
  ),
  star: (
    <path d="M12 2.4 15 8.8 22 9.8 17 14.6 18.2 21.4 12 18.1 5.8 21.4 7 14.6 2 9.8 9 8.8Z" />
  ),
  'in-development': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path
        fill="currentColor"
        stroke="none"
        d="M12 5.6a6.4 6.4 0 0 1 0 12.8Z"
      />
    </>
  ),
  complete: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.2 12 2.6 2.6 5-5.2" />
    </>
  ),
  paused: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9v6m4.8-6v6" />
    </>
  ),
  experimental: (
    <path d="M8.5 3h7M10 3v6l-6 9a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3l-6-9V3M7 14h10" />
  ),
  live: (
    <>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path d="M8 7a6.5 6.5 0 0 0 0 10m8-10a6.5 6.5 0 0 1 0 10M5 4a10.5 10.5 0 0 0 0 16M19 4a10.5 10.5 0 0 1 0 16" />
    </>
  ),
  planned: <circle cx="12" cy="12" r="9" strokeDasharray="2.8 3.5" />,
  history: <path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2" />,
  code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
  server: (
    <>
      <rect x="3" y="3" width="18" height="7" rx="2" />
      <rect x="3" y="14" width="18" height="7" rx="2" />
      <path d="M7 6.5h.1M7 17.5h.1" />
    </>
  ),
  shield: (
    <path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Zm-4 10 2.6 2.6 5.5-5.5" />
  ),
  screen: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4M8 21h8M6 13l4-4 3 2 4-4" />
    </>
  ),
  watch: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="4" />
      <path d="M8 5l1-3h6l1 3M8 19l1 3h6l1-3M12 8v4l2 1" />
    </>
  ),
  activity: <path d="M2 12h5l3-9 4 18 3-9h5" />,
  sync: (
    <path d="M3 11a9 9 0 0 1 16-5l2 3m-6 0h6V3M21 13a9 9 0 0 1-16 5l-2-3m6 0H3v6" />
  ),
  graph: (
    <>
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <path d="M12 8v4M5 16v-4h14v4" />
    </>
  ),
  git: (
    <>
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M6 3v12m0 0c0-5 12 0 12-6" />
    </>
  ),
  terminal: <path d="m4 5 7 7-7 7m9 0h7" />,
  layers: <path d="m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
    </>
  ),
  check: <path d="m3 12 6 6L21 6" />,
}

interface ProjectIconProps
{
  name: IconName
  size?: number
}

export function ProjectIcon({ name, size = 16 }: ProjectIconProps)
{
  return (
    <svg
      width={size}
      height={size}
      className="shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  )
}

export function ProjectStatusIcon({ status }: { status: ProjectStatus })
{
  const { label, colorVar } = statusConfig[status]
  return (
    <span
      title={label}
      style={{ color: `var(${colorVar})` }}
      className="inline-flex shrink-0"
    >
      <ProjectIcon name={status} />
    </span>
  )
}
