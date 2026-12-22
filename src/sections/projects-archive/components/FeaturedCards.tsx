// src/sections/projects-archive/components/FeaturedCards.tsx
// featured projects as picture cards that open their details

import type { MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'

import { getFeaturedProjects } from '~/content/projects'
import { ProjectLinks } from '~/shared/components/layout/ProjectLinks'
import { StatusLabel } from '~/shared/components/ui/StatusDot'
import type { Project, ProjectId } from '~/shared/types'
import { FOCUS_RING_CLASSES, cn } from '~/shared/utils/classNames'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'
import type { ProjectLinkProps } from '~/sections/projects-archive/hooks/useProjectSelection'

// narrower files are logos, too small to fill the frame
const MIN_SCREENSHOT_WIDTH = 640

// a logo sits whole on the frame's mat. a wide screenshot keeps its top left
// corner, where the header is; a tall one loses more & reads from its middle
function getImageClasses(width: number, height: number): string
{
  if (width < MIN_SCREENSHOT_WIDTH)
  {
    return 'h-[62%] w-auto rounded-[14%]'
  }
  return cn('size-full object-cover', width > height && 'object-left-top')
}

// one frame shape for screenshots & logos
function FeaturedImage({ project }: { project: Project })
{
  const {
    imagePath,
    imageAlt,
    imageWidth = 0,
    imageHeight = 0,
  } = getProjectViewModel(project)

  return (
    <div className="row-span-2 flex h-[4.75rem] items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] transition-colors duration-200 group-hover:border-[var(--accent)]/60 sm:aspect-video sm:h-auto sm:w-full lg:max-h-[21dvh]">
      <img
        src={project.feature?.thumbnailPath ?? imagePath}
        alt={imageAlt}
        width={imageWidth}
        height={imageHeight}
        className={getImageClasses(imageWidth, imageHeight)}
      />
    </div>
  )
}

// props for the featured cards
interface FeaturedCardsProps
{
  getLink: (id: ProjectId) => ProjectLinkProps
  onPick?: MouseEventHandler<HTMLAnchorElement>
}

// thumbnail beside the title on phones, picture on top from sm up
export function FeaturedCards({ getLink, onPick }: FeaturedCardsProps)
{
  return (
    <ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:gap-y-7">
      {getFeaturedProjects(true).map((project) => (
        <li
          key={project.id}
          className="group relative grid grid-cols-[min(7rem,35%)_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-4 sm:block"
        >
          <FeaturedImage project={project} />
          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:pt-3">
            <h3>
              {/* the ::after stretches the link over the whole card */}
              <Link
                {...getLink(project.id)}
                onClick={onPick}
                className={cn(
                  'rounded-sm font-semibold text-[var(--white)] transition-colors group-hover:text-[var(--accent)] after:absolute after:inset-0',
                  FOCUS_RING_CLASSES
                )}
              >
                {project.title}
              </Link>
            </h3>
            <span className="shrink-0 text-xs">
              <StatusLabel status={project.status} />
            </span>
          </div>
          <p className="col-span-2 row-start-3 mt-2 line-clamp-3 text-sm leading-5 sm:mt-1">
            {project.tagline}
          </p>
          <ProjectLinks
            project={project}
            variant="text"
            className="relative z-10 col-start-2 row-start-2 mt-1 sm:mt-1.5"
          />
        </li>
      ))}
    </ul>
  )
}
