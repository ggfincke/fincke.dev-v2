// src/app/router/index.tsx
// route definitions for the application

import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import App from '~/app/App'
import { HomePage } from '~/sections/home/pages/HomePage'
import { ErrorFallback } from '~/shared/components/feedback/ErrorFallback'
import { NotFoundPage } from '~/shared/components/feedback/NotFoundPage'
import { RouteLoadingFallback } from '~/shared/components/feedback/RouteLoadingFallback'
import {
  PUBLIC_ROUTE_CHILD_PATHS,
  PUBLIC_ROUTE_PATHS,
} from '~/shared/routing/publicRoutes'

// shared app route tree for browser & memory routers
export const appRoutes: RouteObject[] = [
  {
    path: PUBLIC_ROUTE_PATHS.home,
    element: <App />,
    errorElement: <ErrorFallback />,
    // a direct visit to a lazy child would otherwise render nothing
    hydrateFallbackElement: <RouteLoadingFallback />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: PUBLIC_ROUTE_CHILD_PATHS.projects,
        lazy: async () =>
        {
          const { ProjectsArchivePage } =
            await import('~/sections/projects-archive/pages/ProjectsArchivePage')
          return { Component: ProjectsArchivePage }
        },
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]

// react router keys a keyless first history entry "default", so every fresh
// load in a tab would share one saved scroll offset. seed a key before the
// router boots; it stays on the entry, so reload & Back still restore
if (!window.history.state?.key)
{
  window.history.replaceState(
    { ...window.history.state, key: Math.random().toString(36).slice(2, 10) },
    ''
  )
}

// * Browser router configuration
export const router = createBrowserRouter(appRoutes)
