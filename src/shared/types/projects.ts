// src/shared/types/projects.ts
// project & collaborator types

import type { TechnologyId } from '~/content/technologies'
import type { DateSpan } from '~/shared/types/dates'

// known project entry ids
export const PROJECT_IDS = [
  'dealshare',
  'r-tcp-and-shared-rate-limits',
  'earmuff',
  'minecart-v2',
  'cloud-computing-projects',
  'reliable-udp-and-real-time-transport',
  'codeviz',
  'cartographer',
  '456code',
  'multi-agent-worker-broker',
  'agentic-scratch',
  'personal-ai-coding-skills',
  'coral',
  'tierlistbuilder',
  'mdx-preview-for-vs-code',
  'mdx-forge',
  'repo-explainer',
  'opencode-to-ccusage',
  'reactive-workbench',
  'reactive-themes',
  'swimmate-v2',
  'portfolio-website-v2',
  'minecart',
  'hopper',
  'ff7-decomp',
  'humaneval-extensions-pass-k-study',
  'loom',
  'conduit',
  'trackbasket',
  'portfolio-website-v1',
  'beacon',
  'instock',
  'deep-learning-architecture-comparison-and-analysis-for-cifar-10',
  'computer-architecture-projects',
  'tcghub',
  'traditional-machine-learning-methods-exploration-for-mnist',
  'optimus',
  'covid-19-case-surveillance-analysis',
  'betterbettor',
  'swimmate',
  'ios-application-development-projects',
  'memory-management-and-threading-in-c',
  'usbap',
  'mips-processor',
  'jbod-storage-system-with-caching-and-network-communication',
] as const

export type ProjectId = (typeof PROJECT_IDS)[number]

// project lifecycle status union type
export type ProjectStatus =
  'live' | 'in-development' | 'paused' | 'complete' | 'experimental' | 'planned'

// featured project presentation tier: default always shows; extra joins where
// the list can run longer (stacked home page, print & the archive)
export type ProjectFeatureTier = 'default' | 'extra'

// explicit availability state for project links/media
export const PROJECT_RESOURCE_AVAILABILITIES = [
  'available',
  'private',
  'archived',
  'not-applicable',
  'pending',
] as const

export type ProjectResourceAvailability =
  (typeof PROJECT_RESOURCE_AVAILABILITIES)[number]

export interface ProjectResourceState
{
  readonly availability: ProjectResourceAvailability
  readonly note?: string
}

export interface ProjectContentStatus
{
  readonly links: ProjectResourceState
  readonly media: ProjectResourceState
}

export interface ProjectsContent
{
  readonly homeHeading: string
  readonly archiveCtaLabel: string
  readonly archiveBackLabel: string
  readonly archiveTitle: string
  readonly archiveListHeading: string
  readonly archiveFooter: string
}

// featured project metadata
export interface ProjectFeature
{
  readonly tier: ProjectFeatureTier
  // globally unique ordering across all featured projects
  readonly order: number
  readonly shortTagline: string
  // the wide, short layout only has room for two small lines
  readonly compactTagline?: string
  // css object-position for the cropped thumbnail (default center)
  readonly thumbnailFocus?: string
  // scales the thumbnail around its focus (default 1), so a detailed screenshot
  // stays readable
  readonly thumbnailZoom?: number
  // css color that fills the frame around a logo; the image is fitted, not cropped
  readonly thumbnailMat?: string
  // small WebP rendition of imagePath for the featured cards; `bun run thumbnails`
  // regenerates it, & the full image stays in the archive details
  readonly thumbnailPath?: string
}

// collaborator entry shape
export interface Collaborator
{
  readonly name: string
  readonly url?: string
}

// external link shape
export interface ExternalLink
{
  readonly url: string
  readonly label: string
}

// the icon identifies the subject of one detail, independent of its heading
export interface ProjectTopic
{
  readonly icon:
    | 'history'
    | 'code'
    | 'server'
    | 'shield'
    | 'screen'
    | 'graph'
    | 'git'
    | 'terminal'
    | 'activity'
    | 'sync'
    | 'layers'
    | 'database'
    | 'check'
    | 'watch'
    | 'lock'
  readonly heading: string
  readonly text: string
}

// project entry shape
export interface Project
{
  readonly id: ProjectId
  readonly title: string
  readonly tagline?: string
  readonly summary?: string
  // version shown w/ the details; replaced at build by the repo's newest
  // github release when repoUrl points at a public repo w/ releases
  readonly version?: string
  readonly period: DateSpan
  readonly status: ProjectStatus
  readonly madeFor: string
  readonly feature?: ProjectFeature
  readonly contentStatus: ProjectContentStatus

  readonly bulletPoints: readonly ProjectTopic[]
  readonly technologies: readonly TechnologyId[]
  readonly imagePath?: string
  // pixel size of the imagePath file, so its box is reserved before it loads
  readonly imageWidth?: number
  readonly imageHeight?: number
  readonly imageAlt?: string
  readonly repoUrl?: string
  readonly liveUrl?: string
  readonly additionalLinks?: readonly ExternalLink[]
  readonly collaborators?: readonly Collaborator[]
}
