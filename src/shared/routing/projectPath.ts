// src/shared/routing/projectPath.ts
// deep links to one project's details on the archive page

import { PUBLIC_ROUTE_PATHS } from '~/shared/routing/publicRoutes'
import type { ProjectId } from '~/shared/types'

// URL search param that names the open project
export const PROJECT_PARAM = 'project'

export function getProjectPath(id: ProjectId): string
{
  return `${PUBLIC_ROUTE_PATHS.projects}?${PROJECT_PARAM}=${id}`
}
