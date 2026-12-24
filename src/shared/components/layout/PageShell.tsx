// src/shared/components/layout/PageShell.tsx
// shared route-level main content shell

import type { ReactNode } from 'react'

import { cn } from '~/shared/utils/classNames'

// id of the main landmark; SkipLink jumps to it
export const MAIN_CONTENT_ID = 'main-content'

// props for page shell
interface PageShellProps
{
  children: ReactNode
  className?: string
}

// shared main landmark & width container for top-level pages
export function PageShell({ children, className }: PageShellProps)
{
  return (
    <main
      id={MAIN_CONTENT_ID}
      className={cn('mx-auto max-w-7xl px-4 outline-none', className)}
    >
      {children}
    </main>
  )
}
