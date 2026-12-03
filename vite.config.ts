// vite.config.ts
// vite build config w/ React, Tailwind, & path aliases

import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'
import { resolveProjectReleases } from './scripts/lib/githubReleases.ts'
import { addModulePreload, applyRouteHead } from './scripts/lib/routeHtml.ts'
import {
  PUBLIC_ROUTES,
  getPublicRouteUrl,
  type PublicRouteSlug,
} from './src/shared/routing/publicRoutes.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// page module behind each lazily loaded route (appRoutes in
// src/app/router/index.tsx); its built chunk is preloaded from that route's html
const LAZY_ROUTE_MODULES: Partial<Record<PublicRouteSlug, string>> = {
  projects: 'src/sections/projects-archive/pages/ProjectsArchivePage.tsx',
}

// write each route's <head> meta: home into index.html itself, every other
// route into `${slug}.html` so hosts serve it at the bare path (Cloudflare &
// vite preview both map /x -> x.html)
function routeHeadPages(): Plugin
{
  return {
    name: 'route-head-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle)
    {
      const index = bundle['index.html']
      if (index?.type !== 'asset' || typeof index.source !== 'string')
      {
        this.error('route-head-pages: built index.html not found')
      }

      const template = index.source
      for (const route of PUBLIC_ROUTES)
      {
        let source = applyRouteHead(template, {
          ...route.head,
          url: getPublicRouteUrl(route),
        })

        // resolved from the bundle so the hashed name is always the built one
        const lazyModule = LAZY_ROUTE_MODULES[route.slug]
        if (lazyModule)
        {
          const moduleId = resolve(__dirname, lazyModule)
          const chunk = Object.values(bundle).find(
            (output) =>
              output.type === 'chunk' &&
              output.isDynamicEntry &&
              output.facadeModuleId === moduleId
          )
          if (!chunk)
          {
            this.error(
              `route-head-pages: no lazy chunk built for ${lazyModule}`
            )
          }
          source = addModulePreload(source, `/${chunk.fileName}`)
        }

        if (route.path === '/')
        {
          index.source = source
          continue
        }
        this.emitFile({
          type: 'asset',
          fileName: `${route.slug}.html`,
          source,
        })
      }
    },
  }
}

// bake each linked repo's newest github release into production builds so
// project versions track releases w/o hand edits (read by githubReleases.ts)
function githubReleases(): Plugin
{
  return {
    name: 'github-releases',
    apply: 'build',
    async config()
    {
      const releases = await resolveProjectReleases(__dirname)
      return { define: { __GITHUB_RELEASES__: JSON.stringify(releases) } }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), routeHeadPages(), githubReleases()],
  resolve: {
    alias: {
      '~': resolve(__dirname, './src'),
    },
  },
  build: {
    // * hashed output gets its own dir, apart from the unhashed public/assets
    // files: public/_headers caches everything under /static as immutable
    assetsDir: 'static',
    rollupOptions: {
      output: {
        // keep core runtime packages in one stable vendor chunk
        manualChunks(id)
        {
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/react-router')
          )
          {
            return 'vendor'
          }
        },
      },
    },
  },
})
