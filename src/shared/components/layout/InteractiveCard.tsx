// src/shared/components/layout/InteractiveCard.tsx
// wrapper component that conditionally renders link or div w/ hover effects

import type { MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { ExternalLink } from '~/shared/components/ui/ExternalLink'
import {
  CARD_HOVER_BACKDROP,
  cn,
  FOCUS_RING_CLASSES,
} from '~/shared/utils/classNames'

const BASE_CLASSES = 'relative block p-1'

// hover affordances only apply to linked cards so static cards don't read as clickable
const LINK_CLASSES = 'group'

// props for interactive card
interface InteractiveCardProps
{
  // opens in a new tab
  href?: string
  // route inside the site, for a card w/o an href
  to?: string
  children: ReactNode
  className?: string
  contentClassName?: string
  // w/ an href only
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

// card wrapper that renders link or div w/ hover effects
export function InteractiveCard({
  href,
  to,
  children,
  className,
  contentClassName,
  onClick,
}: InteractiveCardProps)
{
  const isLink = Boolean(href ?? to)
  const classes = cn(BASE_CLASSES, isLink && LINK_CLASSES, className)
  // linked cards lift their content above the hover backdrop
  const content =
    isLink || contentClassName ? (
      <div className={cn(isLink && 'relative z-10', contentClassName)}>
        {children}
      </div>
    ) : (
      children
    )

  if (href)
  {
    return (
      <ExternalLink href={href} className={classes} onClick={onClick}>
        <div className={CARD_HOVER_BACKDROP} />
        {content}
      </ExternalLink>
    )
  }

  if (to)
  {
    return (
      <Link to={to} className={cn(FOCUS_RING_CLASSES, classes)}>
        <div className={CARD_HOVER_BACKDROP} />
        {content}
      </Link>
    )
  }

  return <div className={classes}>{content}</div>
}
