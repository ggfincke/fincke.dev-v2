// src/sections/projects-archive/components/ProjectDetail.tsx
// one project in full, shared by the pane & the phone dialog

import { ProjectLinks } from '~/shared/components/layout/ProjectLinks'
import { ProjectTechnologies } from '~/shared/components/projects/ProjectTechnologies'
import type { Project } from '~/shared/types'
import { cn } from '~/shared/utils/classNames'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'
import { ProjectIcon } from '~/sections/projects-archive/components/ProjectIcon'
import { ProjectMeta } from '~/sections/projects-archive/components/ProjectMeta'

const TOPIC_COLORS = [
  'text-[var(--blue)]',
  'text-[var(--purple)]',
  'text-[var(--orange)]',
  'text-[var(--green)]',
  'text-[var(--cyan)]',
]

function ProjectIntro({ project }: { project: Project })
{
  const { imagePath, imageAlt, imageWidth, imageHeight } =
    getProjectViewModel(project)
  // portraits & logos leave room for the description beside them
  const ratio = imageWidth && imageHeight ? imageWidth / imageHeight : 0
  const compact = Boolean(imagePath && ratio && ratio <= 1)
  const width = compact
    ? 'min(100%, 11rem)'
    : `min(100%, ${(imageWidth ?? 0) / 2}px, max(26dvh, 12rem) * ${ratio})`

  return (
    <div
      className={cn(
        'mt-5 flex flex-col gap-5',
        compact &&
          'sm:mt-6 sm:max-w-[39rem] sm:flex-row sm:items-center sm:gap-7'
      )}
    >
      <p
        className={cn(
          'max-w-[37rem] text-[1.0625rem] leading-relaxed text-pretty text-[var(--fg)] sm:text-lg',
          compact && 'sm:text-xl sm:leading-normal sm:text-balance'
        )}
      >
        {project.tagline}
      </p>
      {imagePath && imageWidth && imageHeight && (
        <img
          src={imagePath}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          style={{ width }}
          className={cn(
            'h-auto shrink-0 rounded-lg border border-[var(--border)]',
            compact && 'sm:order-first'
          )}
        />
      )}
    </div>
  )
}

interface ProjectDetailProps
{
  project: Project
  titleId: string
}

export function ProjectDetail({ project, titleId }: ProjectDetailProps)
{
  return (
    <article>
      <ProjectMeta project={project} titleId={titleId} />
      <ProjectLinks project={project} variant="button" className="mt-4" />
      <ProjectIntro project={project} />

      <ul className="mt-6 grid max-w-[40rem] gap-4 text-[0.9375rem] leading-6">
        {project.bulletPoints.map(({ heading, icon, text }, index) => (
          <li
            key={heading}
            className={cn(
              'grid grid-cols-[auto_1fr] gap-x-2.5 wrap-anywhere sm:gap-x-3',
              TOPIC_COLORS[index % TOPIC_COLORS.length]
            )}
          >
            <span className="flex h-6 items-center">
              <ProjectIcon name={icon} size={19} />
            </span>
            <div>
              <h3 className="text-[0.96875rem] font-semibold">{heading}</h3>
              <p className="mt-px text-pretty text-[var(--muted)]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <h3 className="mt-6 border-t border-[var(--border)]/65 pt-4 text-sm font-semibold text-[var(--fg)]">
        Built with
      </h3>
      <ProjectTechnologies
        technologies={project.technologies}
        showRelatedProjects
        className="mt-3 flex flex-wrap gap-2"
      />
    </article>
  )
}
