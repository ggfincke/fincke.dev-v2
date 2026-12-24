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
  compact: boolean
}

// a row w/ the thumbnail on the left when the home page is stacked, a column w/
// it on top when the cards sit side by side
export function FeaturedProjectCard({
  project,
  compact,
}: FeaturedProjectCardProps)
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
      className="h-full"
      contentClassName="flex h-full items-center gap-3 lg:flex-col lg:items-stretch lg:gap-2.5 short-landscape:flex-col short-landscape:items-stretch short-landscape:gap-1"
    >
      <FeaturedProjectImage project={project} />

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="flex items-center gap-1.5 text-[0.9375rem] leading-snug font-semibold text-[var(--white)] tight-desktop:text-sm short-landscape:text-sm [&>svg]:shrink-0 [&>svg]:text-[var(--muted)] lg:[&>svg]:ml-auto short-landscape:[&>svg]:ml-auto">
          {project.title}
          {primaryHref ? (
            <ExternalLinkIcon size={14} />
          ) : (
            <ArrowIcon size={14} />
          )}
        </h3>

        <p className="mt-1 text-sm leading-[1.45] text-[var(--muted)] lg:text-pretty short-landscape:mt-0.5 short-landscape:leading-[1.3]">
          {compact && project.feature?.compactTagline
            ? project.feature.compactTagline
            : project.feature?.shortTagline}
        </p>

        <ProjectTechnologies
          technologies={project.technologies.slice(0, 2)}
          size="xs"
          className="mt-auto hidden flex-wrap gap-1.5 pt-2.5 lg:flex short-desktop:hidden"
        />
      </div>
    </InteractiveCard>
  )
}
