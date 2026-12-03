// scripts/lib/browserAudit.ts
// shared browser-audit paths, local origins, & launch flags

import { join } from 'node:path'
import { chromium, type Browser } from 'playwright'

import { REPO_ROOT } from '~/scripts/lib/paths'

export const DEFAULT_DEV_PORT = '5173'
export const DEFAULT_PREVIEW_PORT = '4173'
// vite's own default host; on machines where it resolves to ::1 first, vite
// binds only that, so a 127.0.0.1 default can't reach a plain `bun run preview`
export const LOCALHOST = 'localhost'

export const REPORTS_DIR = join(REPO_ROOT, 'reports')
export const SCREENSHOTS_DIR = join(REPO_ROOT, 'screenshots')

// hint for gates that audit the production build
export const PREVIEW_SERVER_HINT =
  'Run "bun run build && bun run preview" first, then try again.'

const PLAYWRIGHT_LAUNCH_ARGS = ['--no-sandbox', '--disable-gpu'] as const

// chromium launched w/ the flags all the playwright scripts share
export function launchBrowser(): Promise<Browser>
{
  return chromium.launch({ args: [...PLAYWRIGHT_LAUNCH_ARGS] })
}

export const LIGHTHOUSE_CHROME_FLAGS = [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--force-prefers-reduced-motion',
] as const

export function getLocalBaseUrl(defaultPort = DEFAULT_PREVIEW_PORT): string
{
  const explicitBaseUrl = process.env.BASE_URL?.trim()
  if (explicitBaseUrl)
  {
    return trimTrailingSlashes(explicitBaseUrl)
  }

  const host = process.env.HOST?.trim() || LOCALHOST
  const port = process.env.PORT?.trim() || defaultPort

  return `http://${host}:${port}`
}

export function getRouteUrl(baseUrl: string, path: string): string
{
  return new URL(path, `${trimTrailingSlashes(baseUrl)}/`).toString()
}

function trimTrailingSlashes(value: string): string
{
  return value.replace(/\/+$/, '')
}
