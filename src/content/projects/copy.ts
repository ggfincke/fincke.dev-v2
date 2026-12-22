// src/content/projects/copy.ts
// project section & archive page copy

import type { ProjectsContent } from '~/shared/types'
import { deepFreeze } from '~/shared/utils/deepFreeze'

export const PROJECTS_CONTENT = deepFreeze({
  homeHeading: 'Projects',
  archiveCtaLabel: 'View all',
  archiveBackLabel: 'Back',
  archiveTitle: 'All Projects',
  archiveListHeading: 'Project Archive',
  archiveFooter: 'Private repositories available upon request',
} satisfies ProjectsContent)
