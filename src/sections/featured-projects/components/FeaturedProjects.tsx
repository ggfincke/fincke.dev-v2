// src/sections/featured-projects/components/FeaturedProjects.tsx
// featured projects highlight w/ link to full projects page

import { getFeaturedProjects, PROJECTS_CONTENT } from '~/content/projects'
import { StaggeredItem } from '~/shared/components/layout/StaggeredItem'
import { ActionLink } from '~/shared/components/ui/ActionLink'
import { ArrowIcon } from '~/shared/components/ui/icons'
import { useIsPrinting } from '~/shared/hooks/useIsPrinting'
import { useMediaQuery } from '~/shared/hooks/useMediaQuery'
import { PUBLIC_ROUTE_PATHS } from '~/shared/routing/publicRoutes'
import { ANIMATION_DELAYS } from '~/shared/utils/animationConfig'
import { BREAKPOINTS } from '~/shared/utils/breakpoints'
import { FeaturedProjectCard } from '~/sections/featured-projects/components/FeaturedProjectCard'

const { base: BASE_DELAY, step: STEP_DELAY } = ANIMATION_DELAYS.featuredProjects

// featured project cards w/ archive link
export function FeaturedProjects()
{
  const isTwoColumn = useMediaQuery(BREAKPOINTS.twoColumnQuery)
  const isShortLandscape = useMediaQuery(BREAKPOINTS.shortLandscape)
  // paper always gets every card, so the page count holds for any window
  const isPrinting = useIsPrinting()
  const featured = getFeaturedProjects(
    isPrinting || !(isTwoColumn || isShortLandscape)
  )

  return (
    <section aria-labelledby="featured-projects-heading">
      <StaggeredItem baseDelay={BASE_DELAY} stepDelay={STEP_DELAY} index={0}>
        <div className="mb-2 flex items-center justify-between gap-4 px-1 tight-desktop:mb-1 short-landscape:mb-1">
          <h2
            id="featured-projects-heading"
            className="text-sm font-medium text-[var(--muted)]"
          >
            {PROJECTS_CONTENT.homeHeading}
          </h2>
          <ActionLink
            to={PUBLIC_ROUTE_PATHS.projects}
            icon={<ArrowIcon />}
            className="py-0.5"
          >
            {PROJECTS_CONTENT.archiveCtaLabel}
          </ActionLink>
        </div>
      </StaggeredItem>

      {/* one row of equal columns once the page splits, however many cards */}
      <div className="grid gap-3 lg:auto-cols-fr lg:grid-flow-col lg:gap-2 short-landscape:auto-cols-fr short-landscape:grid-flow-col short-landscape:gap-2">
        {featured.map((project, index) => (
          <StaggeredItem
            key={project.id}
            baseDelay={BASE_DELAY}
            stepDelay={STEP_DELAY}
            index={index}
          >
            <FeaturedProjectCard project={project} />
          </StaggeredItem>
        ))}
      </div>
    </section>
  )
}
