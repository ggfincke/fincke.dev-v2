# fincke.dev

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=react-router)](https://reactrouter.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Website](https://img.shields.io/badge/Website-Live_on_fincke.dev-14B8A6?style=flat-square)](https://fincke.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

Personal portfolio site built with Vite, React, TypeScript, and Tailwind CSS. The app has two public routes: a home page that combines intro content, work history, and featured projects, and a lazy-loaded `/projects` archive with responsive table/card layouts and expandable details.

## Live Site

Visit https://fincke.dev

## Highlights

- Nested React Router app shell with shared skip-link and page-shell primitives.
- Structured content model for home copy, work history, education, writing, projects, and canonical technologies.
- Content-owned public asset metadata shared by UI components and repo automation.
- Shared project presentation layer used by both featured cards and the full archive.
- Semantic archive interactions: mobile project cards use explicit expansion buttons, and technology pills with a related-project preview are buttons that toggle it.
- Focused verification pipeline: linting, typechecking, Vitest, asset validation, axe accessibility checks, screenshot smoke capture, Lighthouse, and live content-health checks.

## Tech Stack

- Framework: Vite 8 + React 19
- Language: TypeScript 6 in strict mode
- Routing: React Router 7
- Styling: Tailwind CSS 4 + `src/styles/globals.css`
- Testing: Vitest for focused node-side content and utility checks
- Automation: Playwright screenshots, axe accessibility audits, Lighthouse, custom content-health scripts

## Project Structure

```text
fincke.dev-v2/
├── docs/                        # Tracked maintainer references
├── functions/                   # Cloudflare Pages Function (analytics endpoint)
├── packages/                    # Local ESLint rules and Prettier config
├── public/
│   ├── assets/                  # Images, logos, and project report PDFs
│   ├── documents/               # Current resume PDF
│   ├── static/                  # 404 page for missing build files
│   ├── _headers                 # Cloudflare Pages response headers
│   ├── _redirects               # Old resume URLs -> current resume PDF
│   ├── _routes.json             # Paths that invoke the Pages Function
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/                     # Repo automation and content-health tooling
├── src/
│   ├── app/                     # Root layout route, router, entrypoint
│   ├── content/                 # Authored copy, assets, experience, education, writing, projects, technologies
│   ├── sections/                # Route/section-specific UI
│   ├── shared/                  # Shared components, types, hooks, utilities, routing, analytics
│   └── styles/                  # Global CSS tokens, custom variants, animations, and print styles
├── tests/                       # Focused Vitest checks, plus Python tests for the analytics export
├── vite.config.ts
├── tsconfig*.json
└── package.json
```

## Local Development

### Prerequisites

- Bun 1.3+

### Setup

```bash
bun install
bun run dev
```

Then open `http://localhost:5173`.

## Maintainer Docs

- `docs/architecture.md` - Current-state architecture, content ownership, and verification contracts
- `docs/screenshots.md` - Supported Playwright screenshot workflow and review expectations

Canonical maintained references live in `docs/`. The `dev-docs/` directory is
ignored local working space for audits, templates, and implementation planning
notes, so do not depend on it for repository source-of-truth documentation.

## Scripts

### Deterministic Checks

- `bun run format:check` - Prettier validation without rewriting files, then `bun run lint`
- `bun run lint` - ESLint across app, scripts, tests, `functions/`, the root config files, and the local config packages
- `bun run typecheck` - TypeScript project references for app, scripts, `functions/`, and tests
- `bun run test` - Vitest in single-run mode
- `bun run test:report` - Python tests for the analytics export (needs uv)
- `bun run validate-assets` - Runtime/deployment/retained asset validation
- `bun run bundle` - Vite production bundle only
- `bun run build` - TypeScript validation + Vite production bundle
- `bun run ci:check` - Main CI gate: format check, lint, typecheck, tests, asset validation, and bundle
- `bun run browser:check` - Browser route gate: axe accessibility, Lighthouse, and smoke screenshots against a running preview server

### Live / Manual Checks

- `bun run check-links` - Live external-link verification with host-aware soft/hard failure policy
- `bun run content:health` - Asset validation + live link check
- `uv run scripts/analytics_report.py` - Analytics report for the last 30 days, or raw row export with `export` (needs uv, Python 3.14, and Cloudflare credentials; see Retention and Export in `docs/architecture.md`)
- `bun run audit:accessibility` - Axe accessibility audit for every public route
  Requires `bun run build && bun run preview` on `http://localhost:4173`
- `bun run screenshots` - Playwright screenshot sweep
  Requires `bun run build && bun run preview` on `http://localhost:4173`
- `bun run screenshots:smoke` - CI-friendly route smoke screenshots
  Requires `bun run build && bun run preview` on `http://localhost:4173`
- `bun run lighthouse` - Desktop Lighthouse audits for public routes
  Requires `bun run build && bun run preview` on `http://localhost:4173`

## Updating Content

The source of truth for authored site content lives under `src/content/`:

- Home copy: `src/content/home/hero.ts`, `src/content/home/about.ts`, `src/content/home/socialLinks.ts`
- Public asset paths used by the UI: `src/content/assets/publicAssets.ts`
- Runtime, retained, and deployment asset inventory used by automation: `src/content/assets/publicAssetInventory.ts`
- Work history: `src/content/experience/workExperience.ts`
- Education: `src/content/education/education.ts`
- Writing: `src/content/writing/articles.ts`
- Projects: `src/content/projects/all.ts`, `src/content/projects/copy.ts`
- Project selectors: `src/content/projects/selectors.ts`
- Canonical technologies and aliases: `src/content/technologies/registry.ts`

The shared content contracts live under `src/shared/types/`:

- Home types: `src/shared/types/home.ts`
- Public assets: `src/shared/types/assets.ts`
- Education: `src/shared/types/education.ts`
- Writing: `src/shared/types/writing.ts`
- Work experience: `src/shared/types/experience.ts`
- Projects: `src/shared/types/projects.ts`
- Structured dates: `src/shared/types/dates.ts`
- Technology definitions: `src/shared/types/technology.ts`

Project, work, and education IDs are contract-tested against their authored arrays. Authored content records and asset metadata are deeply frozen at module load, so edit the source files instead of mutating imported content. Project records must explicitly describe link and media availability through `contentStatus`; use an unavailable state with a note for private, archived, pending, or intentionally text-only entries. If you are adding or renaming technologies, update the registry first and then reference canonical technology IDs from projects or work experience.

## Runtime Structure

- `/` renders the root layout route plus the `HomePage`
- `/projects` lazy-loads `ProjectsArchivePage`
- Public route paths and slugs live in `src/shared/routing/publicRoutes.ts` so the router and script manifest cannot drift silently
- `App.tsx` owns the shared outer shell and `SkipLink`
- `PageShell` owns the main landmark/container contract used by the route pages
- Error and 404 feedback pages use shared feedback primitives instead of the normal page shell

## Automation Notes

- CI and release workflows both run `bun run ci:check`; CI runs `bun run test:report` before it
- CI then serves the bundle `ci:check` just built with Vite preview and runs `bun run browser:check` against `http://127.0.0.1:4173` in the same job; each browser check confirms the HTTP status, final path, served title and canonical URL, and page heading of the route it inspects
- A separate scheduled/manual GitHub Actions workflow runs `bun run typecheck` and `bun run content:health`, then `bun audit --prod` even if one of those failed
- The full screenshot sweep remains manual review; CI only captures the lightweight smoke screenshot matrix
- Release tags must be strict semver `vX.Y.Z` or `vX.Y.Z-<prerelease>`, reachable from `main`, equal to the `package.json` version, and backed by a `## [version]` changelog section with notes; the release workflow checks all of that before it pushes or publishes anything
- The release workflow verifies in a read-only job, then a separate write job promotes and publishes without installing dependencies
- The latest stable release tag moves `prod` directly, with no pull request
- Workflow actions are pinned to commit SHAs; Dependabot proposes updates monthly, with minor and patch bumps grouped into one pull request and each major bump on its own

## Deployment

`main` is the integration branch. `prod` is the production branch and should be the Cloudflare production deployment source. The latest stable `v*` tag moves `prod` to the tagged tree with no review step: a fast-forward when `prod` is an ancestor of the tag, otherwise a promotion merge commit when `prod`'s tree matches an ancestor of the tag. Any other `prod` history is refused. Older stable tags publish a release without moving `prod` or taking the Latest label, and prerelease tags create GitHub prereleases without moving production.

`bun run build` writes a static bundle to `dist/`. The site is hosted on Cloudflare Pages, and four parts of it depend on that host. `functions/api/analytics.ts` is a Pages Function that records page views and clicks, reached only through the `/api/analytics` path listed in `public/_routes.json`. `public/_headers` sets the security headers and the long-lived caching for hashed files under `/static`. `public/_redirects` sends old resume URLs to the current resume PDF. `public/static/404.html` gives a missing `/static` file a real 404. Any other static host can serve `dist/`, but it records no analytics and applies none of those headers or redirects. The Hosting and Analytics sections of `docs/architecture.md` cover them.

The Cloudflare zone has one custom WAF rule, `Only USA`, that challenges every request from outside the United States on every path, so visitors and automated checkers outside the US get a challenge page before the site.

Cloudflare Pages must use `bun install --frozen-lockfile && bun run build` as the build command. The v3 build image installs Bun from the `BUN_VERSION` variable in the Pages dashboard, not from `packageManager`, so the two must be kept in step. It does not automatically install dependencies from `bun.lock`, so the explicit install keeps devDependencies available for the TypeScript build.

## Contributing

This is a personal portfolio repo and is not accepting feature PRs. Feel free to fork the structure for your own site.

## License

The code is MIT licensed (see [LICENSE](LICENSE)), which does not cover the personal content (resume, portrait, and copy) or the third-party marks and logos in this repo.
