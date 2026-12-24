// src/shared/components/layout/StaggeredItem.tsx
// wrapper for staggered entrance animation list items

import type { ReactNode } from 'react'

import { getStaggerProps } from '~/shared/utils/animationConfig'

interface StaggeredItemProps
{
  baseDelay: number
  stepDelay: number
  index: number
  children: ReactNode
}

export function StaggeredItem({
  baseDelay,
  stepDelay,
  index,
  children,
}: StaggeredItemProps)
{
  return <div {...getStaggerProps(baseDelay, stepDelay, index)}>{children}</div>
}
