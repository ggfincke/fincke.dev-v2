// src/shared/utils/statusConfig.ts
// shared label, color & sort rank of each project status

import type { ProjectStatus } from '~/shared/types'

// status display configuration shape
interface StatusConfig
{
  label: string
  colorVar: string
  // sort rank: lower = "more active" (bubbles to the top of an ascending sort)
  rank: number
}

// status-to-display mapping for all project statuses
export const statusConfig: Record<ProjectStatus, StatusConfig> = {
  'in-development': {
    label: 'In Development',
    colorVar: '--status-in-development',
    rank: 1,
  },
  complete: {
    label: 'Complete',
    colorVar: '--status-complete',
    rank: 5,
  },
  paused: {
    label: 'Paused',
    colorVar: '--status-paused',
    rank: 3,
  },
  experimental: {
    label: 'Experimenting',
    colorVar: '--status-experimental',
    rank: 2,
  },
  planned: {
    label: 'Planned',
    colorVar: '--status-planned',
    rank: 4,
  },
  live: {
    label: 'Live',
    colorVar: '--status-live',
    rank: 0,
  },
}
