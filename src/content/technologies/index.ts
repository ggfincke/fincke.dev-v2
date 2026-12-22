// src/content/technologies/index.ts
// barrel exports for the canonical technology registry

export {
  getTechnology,
  getTechnologyColor,
  getTechnologyDisplay,
  getTechnologyIds,
  getTechnologyTerms,
  resolveTechnologyId,
} from '~/content/technologies/registry'

export type { TechnologyId } from '~/content/technologies/registry'
