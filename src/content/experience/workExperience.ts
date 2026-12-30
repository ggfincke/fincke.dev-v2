// src/content/experience/workExperience.ts
// work experience timeline data

import type { ExperienceContent, WorkExperience } from '~/shared/types'
import { deepFreeze } from '~/shared/utils/deepFreeze'

export const EXPERIENCE_CONTENT = deepFreeze({
  heading: 'Experience',
  resumeCtaLabel: 'View Full Resume',
} satisfies ExperienceContent)

export const WORK_EXPERIENCE = deepFreeze([
  {
    id: 'westinghouse-software-developer-intern',
    title: 'Software Developer Intern, GIC Tools and Applications',
    company: 'Westinghouse Electric Company',
    period: {
      start: {
        year: 2026,
        month: 5,
      },
      end: {
        year: 2026,
        month: 12,
      },
    },
    description:
      'Built and deployed a Python/FastAPI service over legacy Oracle document data with audit-trailed write/undo and access controls. Built a terminal app for nontechnical users to compare document revisions, making project-wide comparisons roughly 12x faster than the existing Windows tool, then led backend work on DocMon, which automated those checks and was live on SharePoint before handoff.',
    technologies: ['python', 'fastapi', 'oracle', 'openapi'],
  },
  {
    id: 'scale-ai-software-engineer-contract',
    title: 'Software Engineer (contract)',
    company: 'Scale AI',
    period: {
      start: {
        year: 2024,
        month: 5,
      },
      end: {
        year: 2025,
        month: 7,
      },
    },
    description:
      'Built Python/Docker evaluation harnesses for LLM-generated code with pass@k scoring and failure analysis. Created schema-versioned Pydantic/JSON Schema pipelines with deterministic sampling, plus dashboards for evaluation failure triage.',
    technologies: [
      'python',
      'docker',
      'pydantic',
      'json-schema',
      'llm-evaluation',
    ],
  },
] satisfies WorkExperience[])
