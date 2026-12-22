// src/sections/featured-projects/components/FeaturedProjectCard.tsx
// featured project card w/ thumbnail, title & short tagline

import { trackAnalyticsEvent } from '~/shared/analytics/track-event'
import { InteractiveCard } from '~/shared/components/layout/InteractiveCard'
import { ProjectTechnologies } from '~/shared/components/projects/ProjectTechnologies'
import { ArrowIcon, ExternalLinkIcon } from '~/shared/components/ui/icons'
import { getProjectPath } from '~/shared/routing/projectPath'
import type { Project } from '~/shared/types'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'
import { FeaturedProjectImage } from '~/sections/featured-projects/components/FeaturedProjectImage'

// props for featured project card
interface FeaturedProjectCardProps
{
  project: Project
}

// a row w/ the thumbnail on the left when the home page is stacked, a column w/
// it on top when the cards sit side by side
export function FeaturedProjectCard({ project }: FeaturedProjectCardProps)
{
  const { primaryHref } = getProjectViewModel(project)
  // w/o a public link the card opens the project's own entry on /projects
  const linkProps = primaryHref
    ? {
        href: primaryHref,
        onClick: () =>
          trackAnalyticsEvent({
            type: 'project_click',
            projectId: project.id,
            destination: primaryHref === project.liveUrl ? 'live' : 'repo',
          }),
      }
    : { to: getProjectPath(project.id) }

  return (
    <InteractiveCard
      {...linkProps}
      contentClassName="flex items-center gap-3 lg:flex-col lg:items-stretch lg:gap-2 tight-desktop:gap-1.5 short-landscape:flex-col short-landscape:items-stretch short-landscape:gap-1"
    >
      <FeaturedProjectImage project={project} />

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium text-[var(--white)]">
          {project.title}
          {primaryHref ? (
            <ExternalLinkIcon size={12} className="ml-1 inline-block" />
          ) : (
            <ArrowIcon size={14} className="ml-1 inline-block" />
          )}
        </h3>

        <p className="mt-0.5 text-sm leading-snug text-[var(--muted)] lg:leading-relaxed tight-desktop:leading-snug short-landscape:line-clamp-2">
          {project.feature?.shortTagline}
        </p>

        <ProjectTechnologies
          technologies={project.technologies.slice(0, 2)}
          size="xs"
          className="mt-2 hidden flex-wrap gap-1.5 lg:flex short-desktop:hidden"
        />
      </div>
    </InteractiveCard>
  )
}
