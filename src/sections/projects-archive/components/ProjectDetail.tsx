// src/sections/projects-archive/components/ProjectDetail.tsx
// one project in full, shared by the pane & the phone dialog

import { ProjectLinks } from '~/shared/components/layout/ProjectLinks'
import { ProjectTechnologies } from '~/shared/components/projects/ProjectTechnologies'
import type { Project } from '~/shared/types'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'
import { ProjectMeta } from '~/sections/projects-archive/components/ProjectMeta'

function DetailImage({ project }: { project: Project })
{
  const { imagePath, imageAlt, imageWidth, imageHeight } =
    getProjectViewModel(project)

  if (!imagePath || !imageWidth || !imageHeight)
  {
    return null
  }

  // half the file's pixels stays sharp on a 2x screen & keeps logos small; the
  // height cap leaves room for the text, but never below a readable picture
  const ratio = imageWidth / imageHeight
  const width = `min(100%, ${imageWidth / 2}px, max(26dvh, 12rem) * ${ratio})`

  return (
    <img
      src={imagePath}
      alt={imageAlt}
      width={imageWidth}
      height={imageHeight}
      style={{ width }}
      className="mt-6 h-auto rounded-lg border border-[var(--border)]"
    />
  )
}

// props for the project details
interface ProjectDetailProps
{
  project: Project
  // names the pane or dialog around it
  titleId: string
}

export function ProjectDetail({ project, titleId }: ProjectDetailProps)
{
  const isPrivate = project.contentStatus.links.availability === 'private'

  return (
    <article>
      <h2
        id={titleId}
        className="mb-2 text-2xl leading-8 font-bold text-balance text-[var(--white)]"
      >
        {project.title}
      </h2>
      <ProjectMeta project={project} />
      {isPrivate && <p className="mt-4 text-sm">Private repo</p>}
      <ProjectLinks project={project} variant="button" className="mt-4" />

      <p className="mt-6 max-w-[36rem] text-lg leading-7 text-pretty text-[var(--fg)]">
        {project.tagline}
      </p>
      <DetailImage project={project} />

      <ul className="mt-6 max-w-[36rem] list-disc space-y-2 pl-5 text-[0.9375rem] leading-6 marker:text-[var(--accent-dark)]">
        {/* wrap-anywhere breaks tokens w/ no break point, like slash lists */}
        {project.bulletPoints.map((point) => (
          <li key={point} className="wrap-anywhere">
            {point}
          </li>
        ))}
      </ul>

      <h3 className="mt-7 text-sm">Built with</h3>
      <ProjectTechnologies
        technologies={project.technologies}
        showRelatedProjects
        className="mt-3 flex flex-wrap gap-2"
      />
    </article>
  )
}
