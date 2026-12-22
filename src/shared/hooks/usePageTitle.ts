// src/shared/hooks/usePageTitle.ts
// document title for pages outside the public routes, w/ restore to the default

import { useEffect } from 'react'

import { HOME_HEAD } from '~/shared/routing/publicRoutes'

const DEFAULT_TITLE = HOME_HEAD.title

// set the document title for a page w/o route head copy (the 404 & the error
// page); restores the default on unmount. useRouteHead owns public routes
export function usePageTitle(title?: string): void
{
  useEffect(() =>
  {
    document.title = title ? `${title} | Garrett Fincke` : DEFAULT_TITLE

    return () =>
    {
      document.title = DEFAULT_TITLE
    }
  }, [title])
}
