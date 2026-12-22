// src/shared/components/layout/StaggeredItem.tsx
// wrapper for staggered entrance animation list items

import type { ReactNode } from 'react'

import { getStaggerProps } from '~/shared/utils/animationConfig'

interface StaggeredItemProps
{
  baseDelay: number
  stepDelay: number
  // omit to render the item w/o its entrance
  index?: number
  children: ReactNode
  maxDelay?: number
}

export function StaggeredItem({
  baseDelay,
  stepDelay,
  index,
  children,
  maxDelay,
}: StaggeredItemProps)
{
  const staggerProps =
    index === undefined
      ? undefined
      : getStaggerProps(baseDelay, stepDelay, index, maxDelay)

  return <div {...staggerProps}>{children}</div>
}
