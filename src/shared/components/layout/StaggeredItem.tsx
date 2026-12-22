// src/shared/components/layout/StaggeredItem.tsx
// wrapper for staggered entrance animation list items

import type { ReactNode } from 'react'

import { getStaggerProps } from '~/shared/utils/animationConfig'
import { cn } from '~/shared/utils/classNames'

interface StaggeredItemProps
{
  baseDelay: number
  stepDelay: number
  // omit to render the item w/o its entrance
  index?: number
  children: ReactNode
  className?: string
  maxDelay?: number
}

export function StaggeredItem({
  baseDelay,
  stepDelay,
  index,
  children,
  className,
  maxDelay,
}: StaggeredItemProps)
{
  const stagger =
    index === undefined
      ? undefined
      : getStaggerProps(baseDelay, stepDelay, index, maxDelay)

  return (
    <div className={cn(stagger?.className, className)} style={stagger?.style}>
      {children}
    </div>
  )
}
