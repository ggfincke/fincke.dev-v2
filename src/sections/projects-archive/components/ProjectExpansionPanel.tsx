// src/sections/projects-archive/components/ProjectExpansionPanel.tsx
// shared expandable panel wrapper for project details

import { useState, type AnimationEvent, type ReactNode } from 'react'

import { MOTION_CLASSES } from '~/shared/utils/animationConfig'

// props for shared project expansion panel
interface ProjectExpansionPanelProps
{
  expanded: boolean
  hasOpened: boolean
  id: string
  label: string
  children: ReactNode
}

// shared animated expansion panel for mobile & desktop archive layouts
export function ProjectExpansionPanel({
  expanded,
  hasOpened,
  id,
  label,
  children,
}: ProjectExpansionPanelProps)
{
  // the enter class comes off once its fade ends: a sort moves an open panel
  // in the DOM, which would restart the animation from opacity 0
  const [entered, setEntered] = useState(false)

  // closing re-arms the fade for the next open
  if (!expanded && entered)
  {
    setEntered(false)
  }

  // animationend bubbles up from descendants, so only the panel's own counts
  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) =>
  {
    if (event.target === event.currentTarget)
    {
      setEntered(true)
    }
  }

  return (
    <div
      className={`grid ${MOTION_CLASSES.emphasizedGridRows} ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
    >
      <div className="overflow-hidden">
        <div
          id={id}
          role="region"
          aria-label={label}
          aria-hidden={!expanded}
          inert={!expanded}
          className={expanded && !entered ? 'expand-content-enter' : undefined}
          onAnimationEnd={onAnimationEnd}
        >
          {hasOpened ? children : null}
        </div>
      </div>
    </div>
  )
}
