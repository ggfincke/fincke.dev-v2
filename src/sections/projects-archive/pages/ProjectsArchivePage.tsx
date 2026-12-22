// src/sections/projects-archive/pages/ProjectsArchivePage.tsx
// projects page: list & details side by side, or stacked on narrow windows

import { useState } from 'react'

import { PROJECTS_CONTENT } from '~/content/projects'
import { PageShell } from '~/shared/components/layout/PageShell'
import { ActionLink } from '~/shared/components/ui/ActionLink'
import { ChevronIcon } from '~/shared/components/ui/icons'
import { useIsPrinting } from '~/shared/hooks/useIsPrinting'
import { useMediaQuery } from '~/shared/hooks/useMediaQuery'
import { PUBLIC_ROUTE_PATHS } from '~/shared/routing/publicRoutes'
import { BREAKPOINTS } from '~/shared/utils/breakpoints'
import { ProjectsPrintList } from '~/sections/projects-archive/components/ProjectsPrintList'
import { SplitView } from '~/sections/projects-archive/components/SplitView'
import { StackedView } from '~/sections/projects-archive/components/StackedView'
import { useProjectSelection } from '~/sections/projects-archive/hooks/useProjectSelection'

function ArchiveHeader()
{
  return (
    <header>
      <ActionLink
        to={PUBLIC_ROUTE_PATHS.home}
        icon={<ChevronIcon size={16} direction="left" />}
        iconPosition="start"
        className="-ml-1 min-h-6 print:hidden"
      >
        {PROJECTS_CONTENT.archiveBackLabel}
      </ActionLink>
      <h1 className="mt-1 text-4xl font-bold text-[var(--cyan)]">
        {PROJECTS_CONTENT.archiveTitle}
      </h1>
    </header>
  )
}

// * Projects archive page component
export function ProjectsArchivePage()
{
  const {
    projects,
    openProject,
    sortState,
    getPaneLink,
    getDialogLink,
    closeDialog,
    sort,
  } = useProjectSelection()
  const isPrinting = useIsPrinting()
  const isWide = useMediaQuery(BREAKPOINTS.twoColumnQuery)
  const [isSplit, setIsSplit] = useState(isWide)

  // paper has its own width; the hidden screen layout sits that out, so its
  // scroll positions, focus & dialog are still there afterwards
  if (!isPrinting && isSplit !== isWide)
  {
    setIsSplit(isWide)
  }

  // an implicit desktop selection must never pop a dialog on a narrow screen
  const paneProject = openProject ?? projects[0]
  const viewProps = { projects, sortState, onSort: sort }

  return (
    <PageShell className="pt-6 pb-16 lg:flex lg:h-dvh lg:min-h-[34rem] lg:flex-col lg:pt-8 lg:pb-0 print:block print:h-auto print:min-h-0 print:py-0">
      <ArchiveHeader />
      {isSplit ? (
        <SplitView
          {...viewProps}
          openProject={paneProject}
          getLink={getPaneLink}
        />
      ) : (
        <StackedView
          {...viewProps}
          openProject={openProject}
          getLink={getDialogLink}
          onClose={closeDialog}
        />
      )}
      {isPrinting && (
        <ProjectsPrintList
          projects={projects}
          openProject={isSplit ? paneProject : openProject}
        />
      )}
    </PageShell>
  )
}
