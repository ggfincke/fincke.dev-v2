// src/sections/projects-archive/components/ProjectsMobileList.tsx
// stacked card layout of the projects archive for narrow screens

import { StaggeredItem } from '~/shared/components/layout/StaggeredItem'
import type { Project, ProjectId } from '~/shared/types'
import { ANIMATION_DELAYS } from '~/shared/utils/animationConfig'
import { ProjectExpansionPanel } from '~/sections/projects-archive/components/ProjectExpansionPanel'
import { ProjectMobileCard } from '~/sections/projects-archive/components/ProjectMobileCard'
import { MobileProjectDetails } from '~/sections/projects-archive/components/ProjectExpandedDetails'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'

// props for the mobile projects list
interface ProjectsMobileListProps
{
  projects: readonly Project[]
  isExpanded: (id: ProjectId) => boolean
  hasOpened: (id: ProjectId) => boolean
  toggleRow: (id: ProjectId) => void
  // true once a sort or a layout swap has played; cards then skip the stagger
  entranceRetired: boolean
}

// one card per project, each w/ its own expandable details panel
export function ProjectsMobileList({
  projects,
  isExpanded,
  hasOpened,
  toggleRow,
  entranceRetired,
}: ProjectsMobileListProps)
{
  return (
    <div className="space-y-4">
      {projects.map((project, index) =>
      {
        const expanded = isExpanded(project.id)
        const opened = hasOpened(project.id)
        const viewModel = getProjectViewModel(project)

        return (
          <StaggeredItem
            key={`mobile-project-${project.id}`}
            baseDelay={ANIMATION_DELAYS.projectsArchive.mobile.base}
            stepDelay={ANIMATION_DELAYS.projectsArchive.mobile.step}
            index={entranceRetired ? undefined : index}
            maxDelay={ANIMATION_DELAYS.projectsArchive.maxDelay}
          >
            <ProjectMobileCard
              project={project}
              viewModel={viewModel}
              expanded={expanded}
              toggleRow={toggleRow}
            />

            <ProjectExpansionPanel
              expanded={expanded}
              hasOpened={opened}
              id={viewModel.detailsId}
              label={viewModel.detailsLabel}
            >
              <MobileProjectDetails project={project} viewModel={viewModel} />
            </ProjectExpansionPanel>
          </StaggeredItem>
        )
      })}
    </div>
  )
}
