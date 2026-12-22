// src/shared/components/ui/TechPills.tsx
// reusable technology pills

import type { TechnologyId } from '~/content/technologies'
import type { Project } from '~/shared/types'
import { SkillPill } from '~/shared/components/ui/SkillPill'

// props for technology pills
interface TechPillsProps
{
  technologies: readonly TechnologyId[]
  size?: 'xs' | 'sm'
  showProjectsOnHover?: boolean
  getRelatedProjects?: (technologyId: TechnologyId) => readonly Project[]
  className?: string
  as?: 'div' | 'ul'
}

// one pill per technology, as a plain row or a list
export function TechPills({
  technologies,
  size = 'sm',
  showProjectsOnHover,
  getRelatedProjects,
  className,
  as: Wrapper = 'div',
}: TechPillsProps)
{
  const rendersList = Wrapper === 'ul'

  return (
    <Wrapper className={className}>
      {technologies.map((technologyId) =>
        rendersList ? (
          <li key={technologyId}>
            <SkillPill
              technologyId={technologyId}
              size={size}
              showProjectsOnHover={showProjectsOnHover}
              getRelatedProjects={getRelatedProjects}
            />
          </li>
        ) : (
          <SkillPill
            key={technologyId}
            technologyId={technologyId}
            size={size}
            showProjectsOnHover={showProjectsOnHover}
            getRelatedProjects={getRelatedProjects}
          />
        )
      )}
    </Wrapper>
  )
}
