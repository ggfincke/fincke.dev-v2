// src/sections/projects-archive/components/ProjectDialog.tsx
// full-screen project details for windows too narrow to split

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type SyntheticEvent,
} from 'react'
import { useLocation } from 'react-router-dom'

import type { Project } from '~/shared/types'
import { ACTION_LINK_CLASSES, cn } from '~/shared/utils/classNames'
import { ProjectDetail } from '~/sections/projects-archive/components/ProjectDetail'

const TITLE_ID = 'project-dialog-title'

// keeps the page still behind the dialog; on paper it could cut the list off
const SCROLL_LOCK_CLASS = 'not-print:overflow-hidden'

function CloseIcon()
{
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

// Escape closes an open tooltip first (useTooltipTrigger), then the dialog
function keepOpenForTooltip(event: KeyboardEvent<HTMLDialogElement>)
{
  if (
    event.key === 'Escape' &&
    event.currentTarget.querySelector('[role="tooltip"]')
  )
  {
    event.preventDefault()
  }
}

// props for the project dialog
interface ProjectDialogProps
{
  // undefined keeps it closed
  project?: Project
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps)
{
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isClosing = useRef(false)
  const isOpen = project !== undefined
  const { key: entryKey } = useLocation()

  // the native calls trap focus & hand it back to the tapped entry
  useLayoutEffect(() =>
  {
    const dialog = dialogRef.current
    if (!dialog || !isOpen)
    {
      return
    }

    dialog.showModal()
    document.documentElement.classList.add(SCROLL_LOCK_CLASS)
    return () =>
    {
      document.documentElement.classList.remove(SCROLL_LOCK_CLASS)
      dialog.close()
    }
  }, [isOpen])

  // the entry a close lands on can have a project open too, after a rotated
  // tablet or a double tap, & that one has to be closable as well
  useEffect(() =>
  {
    isClosing.current = false
  }, [entryKey])

  // the url closes the dialog. stepping back in history takes a moment, & a
  // second tap in that time would step back again & leave the page
  function requestClose(event: SyntheticEvent)
  {
    event.preventDefault()
    if (!isClosing.current)
    {
      isClosing.current = true
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={TITLE_ID}
      onKeyDown={keepOpenForTooltip}
      onCancel={requestClose}
      className="h-dvh max-h-none w-full max-w-none overscroll-contain bg-[var(--bg)] text-[var(--muted)]"
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 flex justify-end border-b border-[var(--border)] bg-[var(--bg)] px-4">
            <button
              type="button"
              onClick={requestClose}
              className={cn(ACTION_LINK_CLASSES, '-mr-1 my-1 min-h-10 px-1')}
            >
              Close
              <CloseIcon />
            </button>
          </div>
          <div className="px-4 pt-6 pb-16">
            <ProjectDetail project={project} titleId={TITLE_ID} />
          </div>
        </>
      )}
    </dialog>
  )
}
