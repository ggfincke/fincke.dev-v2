// src/sections/projects-archive/components/ProjectsPrintList.tsx
// every project as plain entries, for paper only

import { PROJECTS_CONTENT } from '~/content/projects'
import { getTechnologyDisplay } from '~/content/technologies'
import { ProjectLinks } from '~/shared/components/layout/ProjectLinks'
import type { Project } from '~/shared/types'
import { ProjectMeta } from '~/sections/projects-archive/components/ProjectMeta'

// props for the printed list
interface ProjectsPrintListProps
{
  projects: readonly Project[]
  // the one entry that also prints its bullets
  openProject?: Project
}

export function ProjectsPrintList({
  projects,
  openProject,
}: ProjectsPrintListProps)
{
  return (
    <div className="mt-4 hidden text-sm print:block">
      {projects.map((project) => (
        <article
          key={project.id}
          className="break-inside-avoid border-t border-[var(--border)] py-3"
        >
          <h2 className="text-base font-bold text-[var(--white)]">
            {project.title}
          </h2>
          <ProjectMeta project={project} />
          <p className="mt-1 text-[var(--fg)]">{project.tagline}</p>
          {project === openProject && (
            <ul className="my-2 list-disc space-y-1 pl-5">
              {project.bulletPoints.map((point) => (
                <li key={point} className="wrap-anywhere">
                  {point}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-1">
            Built with{' '}
            {project.technologies
              .map((id) => getTechnologyDisplay(id).label)
              .join(', ')}
          </p>
          <ProjectLinks project={project} variant="print" className="mt-1" />
        </article>
      ))}
      <p className="border-t border-[var(--border)] pt-3">
        {PROJECTS_CONTENT.archiveFooter}
      </p>
    </div>
  )
}
