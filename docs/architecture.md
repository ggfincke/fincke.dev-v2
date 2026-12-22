# Architecture

Current maintainer reference for the consolidated `fincke.dev-v2` codebase. This document is intentionally narrow: it tracks the source-of-truth modules, shared runtime contracts, and verification entrypoints that actively exist in the repo.

## Stack Snapshot

React, React DOM, and React Router DOM at runtime; TypeScript, Vite, Tailwind CSS, Vitest, Playwright, and Lighthouse for build and verification. `package.json` is the only source of truth for versions.

## Runtime Shape

### Routes

- `/`
  Renders the root layout route plus `HomePage`
- `/projects`
  Lazy-loads `ProjectsArchivePage`
- `*`
  Renders `NotFoundPage`
- `src/shared/routing/publicRoutes.ts`
  Canonical site origin, public route paths, slugs, and per-route `<head>` copy consumed by the React router, the Vite build, and script manifest helpers
- `vite.config.ts` (`githubReleases`)
  On production builds, resolves each GitHub-linked project's newest release via `scripts/lib/githubReleases.ts` (set `GITHUB_TOKEN` to raise API limits) and injects it as `__GITHUB_RELEASES__`; `src/shared/utils/githubReleases.ts` reads it for the version in the archive's project details, falling back to each project's authored `version`. In a build, this repo's own version comes from `package.json`.
- `vite.config.ts` (`routeHeadPages`)
  Writes each route's `head` metadata into the built HTML via `scripts/lib/routeHtml.ts`: home into `index.html` itself and every other route into `<slug>.html` (e.g. `projects.html`), so link previews and crawlers see route-specific title/description/canonical tags. Cloudflare and `vite preview` serve it at the bare path. A route listed in `LAZY_ROUTE_MODULES` also gets a `modulepreload` link for its page chunk, so a direct visit to `/projects` fetches the archive chunk alongside the entry script.
- `src/shared/hooks/useRouteHead.ts`
  Rewrites the same tags on client navigation. Both sides walk `ROUTE_HEAD_TAGS` in `publicRoutes.ts`, so the list of route-specific tags has one owner.

### Hosting

Cloudflare Pages builds `prod` and serves `dist/`. Three files at the root of `public/` configure it: `_routes.json` sends only `/api/analytics` to the Pages Function (see Analytics below), `_headers` sets response headers for the static files, and `_redirects` sends old resume URLs (`/documents/resume.pdf`, `resume-master.pdf`, and `resume-selected.pdf`) to the current resume with a 302. The redirect target is `RESUME_PATH` in `src/content/assets/publicAssets.ts`; a rename also changes `_headers` and the resume link in `index.html`.

`_headers` puts a Content Security Policy, `X-Content-Type-Options: nosniff`, a referrer policy, and a permissions policy on every static response, and one-year immutable caching on `/static/*` only. `/static` is Vite's `build.assetsDir`, so every file in it has a content hash in its name except `404.html`, which makes Pages answer a missing `/static` file with an uncached 404 instead of the SPA shell; never put another unhashed file in `public/static`. The policy allows only same-origin scripts, styles, images, and fetches, plus the Cloudflare Web Analytics beacon that Pages injects (scripts from `static.cloudflareinsights.com`, connections to `cloudflareinsights.com`), so any other third-party origin or an inline script needs a `_headers` change first. The rules do not apply to the Pages Function response. `vite preview` sends the `/*` block on every path and refuses to start if that block has no Content Security Policy, so check the other rules on a Pages preview deploy.

The three PDFs get only the policy's `frame-ancestors` part, because Safari before 17.6 applies the rest to its own PDF viewer. Each is listed by exact path below the `/*` block, so a new or renamed PDF needs its own entry, and a test fails without it. A `/*.pdf` wildcard would also match missing PDFs, which get the app's HTML and need the full policy.

The build also writes `licenses.md`, the license notices of the packages bundled into the JavaScript (Vite's `build.license`).

### Shared App Chrome

- `src/app/App.tsx`
  Root layout route that renders the outer app frame, one `SkipLink`, and an `Outlet`
- `src/shared/components/layout/PageShell.tsx`
  Shared route-level `main` landmark and max-width container
- `src/shared/components/layout/SkipLink.tsx`
  Shared skip-to-content contract for routed pages
- `src/shared/components/feedback/FullScreenMessagePage.tsx`
  Shared full-screen shell used by `ErrorFallback` and `NotFoundPage`

### Route Pages

- `src/sections/home/pages/HomePage.tsx`
  Home page composition: hero, about, education, writing, and social content on the left, work history and featured projects on the right, plus the decorative wave
- `src/sections/projects-archive/pages/ProjectsArchivePage.tsx`
  Archive page: back link and heading above the split or stacked view, plus a separate project list for print

## Content Sources of Truth

All authored site content lives under `src/content/`. Components consume typed records instead of owning copy, taxonomy data, or public asset paths locally.

### Assets

- `src/content/assets/publicAssets.ts`
  UI-facing public asset paths and image metadata (resume, social preview card, profile photo, school logos). Components and scripts import asset paths from this boundary, not from section component folders.
- `src/content/assets/publicAssetInventory.ts`
  Inventory of runtime, retained, and deployment files under `public/`, built on the paths above and consumed only by repository automation

### Home

- `src/content/home/hero.ts`
- `src/content/home/about.ts`
- `src/content/home/socialLinks.ts`

### Experience

- `src/content/experience/workExperience.ts`

### Education

- `src/content/education/education.ts`

### Writing

- `src/content/writing/articles.ts`
  Published articles shown in the home page Writing list

### Projects

- `src/content/projects/copy.ts`
  Featured-project CTA and archive page copy
- `src/content/projects/all.ts`
  Authored project records, exposed as deeply frozen readonly data. Each project owns explicit `contentStatus.links` and `contentStatus.media` metadata so private, archived, pending, and intentionally text-only entries do not look like unfinished content.
- `src/content/projects/selectors.ts`
  Derived readonly project views:
  `getAllProjects()`, `getFeaturedProjects()`, `getProjectsByTechnology()`

### Technologies

- `src/content/technologies/registry.ts`
  Canonical technology registry
- Owns:
  canonical `TechnologyId`s,
  display labels,
  aliases,
  categories,
  technology color/background resolution

## Shared Data Contracts

Typed contracts live under `src/shared/types/`.

- `dates.ts`
  `YearMonth` and `DateSpan` for month-precision periods
- `home.ts`
  `HeroContent`, `AboutContent`, `SocialLink`, `SocialLinksContent`
- `assets.ts`
  Public asset metadata contracts
- `education.ts`
  `EDUCATION_IDS`, `Education`, `EducationId`, `EducationLogo`
- `experience.ts`
  `WORK_EXPERIENCE_IDS`, `WorkExperience`, `WorkExperienceId`
- `projects.ts`
  `PROJECT_IDS`, `Project`, `ProjectFeature`, `ProjectStatus`, collaborator and external-link types
- `technology.ts`
  `TechnologyCategory` and `TechnologyDefinition`
- `writing.ts`
  `WritingContent` and `Article`

### Important Content Rules

- Projects, work experience, and education use stable authored `id`s
- Projects and work experience reference technologies by canonical `TechnologyId`
- Project, work-history, and education dates use structured `DateSpan` values, not display-string parsing
- Project link/media availability must be explicit through `contentStatus`; `available` must have corresponding URLs/media, and unavailable states must include a reason
- Featured project selection is authored directly on project records through `feature`, and `feature.order` is globally unique across featured entries
- Authored project, work, education, home copy, and asset metadata records are deeply frozen; selectors expose readonly project lists to prevent accidental mutation of canonical content order

## Shared Presentation Contracts

### Project Surfaces

- `src/shared/components/projects/ProjectTechnologies.tsx`
  Shared technology rendering and related-project tooltip wiring. Technology
  pills with related-project previews are buttons: hover or keyboard focus shows
  the preview, and a press (Enter, Space, tap) toggles it, so it can be reopened
  after Escape. Pills without a preview stay plain text.
- `src/shared/components/projects/ProjectCollaborators.tsx`
  Shared collaborator rendering
- `src/shared/utils/projectViewModel.ts`
  Shared derived project display metadata: the home card's link, the image, dates, and version. Links and images follow the explicit project `contentStatus`.
- `src/shared/components/layout/ProjectLinks.tsx`
  Shared project link presentation
- `src/shared/components/ui/StatusDot.tsx`
  Status dot in related-project tooltips
- `src/shared/routing/projectPath.ts`
  Address of one project's entry in the archive (`/projects?project=<id>`), used by home cards without a public link

### Navigation and Link Primitives

- `src/shared/components/ui/ActionLink.tsx`
  CTA/back-link primitive for internal or external navigation
- `src/shared/components/ui/ExternalLink.tsx`
  Shared external-anchor behavior
- `src/shared/components/ui/IconLink.tsx`
  Accessible icon-only link primitive
- `src/shared/components/ui/InlineLink.tsx`
  Prose-link primitive

### Interaction and Styling Utilities

- `src/shared/utils/dateSpan.ts`
  Date formatting and comparison for structured periods
- `src/shared/utils/projectLinks.ts`
  Shared link-label logic for project actions
- `src/shared/utils/breakpoints.ts`
  Shared breakpoint media queries, written in rem so they follow the visitor's default font size. The `short-landscape` query is mirrored by a custom variant in `src/styles/globals.css`, which also holds the CSS-only `short-desktop` and `tight-desktop` variants.
- `src/shared/utils/animationConfig.ts`
  Shared entrance timing for the home page

## Feature Modules

### `src/sections/home`

- `components/Hero.tsx`
- `components/About.tsx`
- `components/SocialLinks.tsx`
- `components/DecorativeWave.tsx`
- `hooks/useViewportFit.ts`
  Shrinks the root font size so the two-column home page fits above the wave without scrolling. Stacked layouts keep the default size and scroll.
- `pages/HomePage.tsx`

### `src/sections/experience`

- `components/JobHistory.tsx`
- `components/JobCard.tsx`
- `components/JobCompanyHeader.tsx`

### `src/sections/education`

- `components/EducationHistory.tsx`
- `components/EducationCard.tsx`
- `components/SchoolLogo.tsx`

### `src/sections/writing`

- `components/WritingList.tsx`

### `src/sections/featured-projects`

- `components/FeaturedProjects.tsx`
- `components/FeaturedProjectCard.tsx`
- `components/FeaturedProjectImage.tsx`

### `src/sections/projects-archive`

- `pages/ProjectsArchivePage.tsx`
  Picks the layout: split from Tailwind `lg` up, stacked below it
- `components/SplitView.tsx`
  The project list beside the selected project. Without an explicit selection, the first project opens in the pane.
- `components/StackedView.tsx`
  Narrow windows start on the same list. A pick opens `ProjectDialog`.
- `components/ProjectDialog.tsx`
  Native modal `dialog` that fills the screen with one project
- `components/ProjectDetail.tsx`
  One project in full, shared by the pane and the dialog
- `components/ProjectMeta.tsx`
- `components/ProjectRows.tsx`
- `components/ProjectIcon.tsx`
- `components/SortBar.tsx`
- `components/SortButton.tsx`
- `components/ProjectsPrintList.tsx`
  Every project as a plain entry, mounted only while printing
- `hooks/useProjectSelection.ts`
  Reads the open project (`?project=<id>`) and sort order from the URL and builds the links that change them. A pick in the split view replaces the history entry, so Back leaves the page. A pick in the stacked view adds one, so Back closes the dialog.
- `hooks/useListKeys.ts`
  Arrow, Home, and End keys for the split list. Only the current row is a tab stop.
- `utils/modifierKeys.ts`
- `utils/projectSort.ts`
  Featured puts the four picks first by `feature.order`, followed by the remaining projects by start date. An explicit sort orders the entire list.

## Analytics

The site records first-party page views and clicks in a Cloudflare Analytics Engine dataset.

### Modules

- `src/shared/analytics/events.ts`
  The wire contract: `ANALYTICS_ENDPOINT` (`/api/analytics`), the event types, the allowed project link and contact destinations and device types, `CRAWLER_USER_AGENT`, and `ANALYTICS_QUERY_KEYS` with the `buildAnalyticsQuery` / `readAnalyticsQuery` pair that the browser and the function both go through
- `src/shared/analytics/source.ts`
  `normalizeAnalyticsSource`, the source-label validation shared by both sides
- `src/shared/analytics/track-event.ts`
  `trackAnalyticsEvent`, the browser sender
- `functions/api/analytics.ts`
  The Pages Function that validates a request and writes one data point
- `public/_routes.json`
  Limits function invocation to `/api/analytics`

### Events

- `page_view`
  Sent by `App.tsx` on load and whenever the matched public route changes. Carries a source and a device type.
- `resume_click`
  Sent by the resume link in `JobHistory.tsx`
- `project_click`
  Sent by `ProjectLinks.tsx` and `FeaturedProjectCard.tsx` with the project id and a destination of `repo`, `live`, or `extra`
- `contact_click`
  Sent by `SocialLinks.tsx` for each URL-backed social link, with the link's icon as the destination (`email`, `github`, `linkedin`, `medium`, `instagram`, `twitter`, or `youtube`), and by its phone button with `phone` when it reveals the number (hiding it sends nothing). The email link in the `About.tsx` paragraph sends `email`.

Every event also carries the visit id described below.

### Client

`trackAnalyticsEvent` sends only from a production build running on `SITE_ORIGIN`, for a path that matches a public route. It sends nothing when `navigator.webdriver` is set, the user agent looks like a crawler or headless browser, or the browser has opted out, and a prerendered page holds its event until `prerenderingchange`. The request is a `POST` with the fields in the query string and no body or referrer. Same-origin cookies go with it, because the pass from a solved Cloudflare challenge is a cookie. Whether that gets every challenged visitor counted is untested.

The visit id is a random UUID from `crypto.randomUUID()`, created on the first send and kept in `sessionStorage` under `analytics-visit`, so it lasts as long as the tab and is not a cookie. Only the `page_view` carries location and source, so the visit id is what joins a click to the page view that brought the visitor in. When storage or `crypto` is unavailable, the event goes out without one.

To stop counting a browser (the owner's own visits, for example), open any page with `?notrack`. That stores `analytics-opt-out` in `localStorage`, and the browser sends nothing from then on; `?notrack=0` removes it and resumes counting. Once the choice is saved, the parameter leaves the address bar, so a copied link cannot opt out someone else. If the browser blocks storage, the parameter stays on purpose, because it is all that keeps the opt-out working when that page reloads.

The source is fixed at page load: a valid `utm_source` wins, then the referrer hostname (`http`, `https`, or `android-app` referrers, with a leading `www.` dropped), with `internal` for a referrer on this site and `direct/unknown` otherwise. The device type is `desktop`, `mobile`, `tablet`, or `unknown`, read from the user agent. Anything thrown while resolving the source or sending is swallowed, and the response is never read, so analytics cannot break rendering.

### Source Tags

A link opened from a PDF, an email, or a mobile app usually arrives with no referrer and is recorded as `direct/unknown`. Links handed out on purpose should carry a `utm_source` so those visits get a source, as the site link in the resume PDF already does:

- `resume` for the resume PDF, `cover-letter` for cover letters
- `github` and `linkedin` for the profile links
- `resume-<company>` for a resume tailored to one company, e.g. `resume-acme`

A tag has to match `SOURCE_TAG` in `src/shared/analytics/source.ts` (lowercase letters, digits, `-` and `_`, starting with a letter or digit, up to 64 characters) once it is trimmed, lowercased, and stripped of a leading `www.`; a hostname is accepted too. Anything else is ignored and the referrer is used instead.

### Function

The function answers anything other than `POST` with 405 and `Allow: POST`. A `POST` gets 403 unless both the request URL origin and the `Origin` header equal `SITE_ORIGIN`, then 400 for an unknown path or event. Each event then gets its own check, also 400 on failure: `project_click` needs a known project id and a `repo`, `live`, or `extra` destination; `contact_click` needs a destination from `CONTACT_LINK_DESTINATIONS` and no project; any other event must carry neither a project nor a destination. Then it returns 503 when the `PAGE_VIEWS` binding is missing. Otherwise it writes one data point and returns 204.

An invalid `source` or `visit` is stored as empty rather than rejected. A `page_view` also records the network it came from, `request.cf.asOrganization` (an ISP, a company, or a hosting provider). Any event is flagged `suspect` when its `User-Agent` header is missing, does not start with `Mozilla/`, or matches `CRAWLER_USER_AGENT`, the same pattern the client uses to skip crawlers. The client's check is easy to bypass by posting to the endpoint directly, so this is the server-side half. Suspect requests are still stored and still get 204, so filter on the flag when counting.

`PAGE_VIEWS` is an Analytics Engine binding set in the Pages dashboard for the production environment only; the repo has no Wrangler config. Preview deploys and local servers record nothing, because the client does not send off the production origin and the function rejects other origins.

The endpoint is public and unauthenticated, and the `Origin` check only stops browsers on other sites, so counts can be forged. Treat them as directional. Cloudflare also rate-limits `POST /api/analytics`; that rule is set in the Cloudflare dashboard, not in this repo.

### Stored Layout

Each data point is twelve blobs, built in one place by `buildAnalyticsBlobs`. Queries read them by position, so the order never changes and new fields go on the end. Unset fields are stored as empty strings. Rows written before `blob10` to `blob12` existed read back with those three empty.

| Column   | Field       | Set on                           | Value                                                                                                        |
| -------- | ----------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `blob1`  | path        | every event                      | Public route path, `/` or `/projects`                                                                        |
| `blob2`  | country     | `page_view`                      | `request.cf.country`                                                                                         |
| `blob3`  | region code | `page_view`                      | `request.cf.regionCode`                                                                                      |
| `blob4`  | city        | `page_view`                      | `request.cf.city`                                                                                            |
| `blob5`  | event       | every event                      | `page_view`, `resume_click`, `project_click`, or `contact_click`                                             |
| `blob6`  | project     | `project_click`                  | Project id from `PROJECT_IDS`                                                                                |
| `blob7`  | destination | `project_click`, `contact_click` | `repo`, `live`, or `extra` for a project click; a value from `CONTACT_LINK_DESTINATIONS` for a contact click |
| `blob8`  | source      | `page_view`                      | Normalized source label                                                                                      |
| `blob9`  | device      | `page_view`                      | `desktop`, `mobile`, `tablet`, or `unknown`                                                                  |
| `blob10` | visit       | every event                      | The visit id when it is a lowercase UUID, else empty                                                         |
| `blob11` | network     | `page_view`                      | `request.cf.asOrganization`, else empty                                                                      |
| `blob12` | flag        | every event                      | `suspect` when the request does not look like a browser, else empty                                          |

### Retention and Export

Analytics Engine keeps data for three months. `scripts/analytics_report.py` (Python standard library only, run with uv) reads the `fincke_page_views` dataset through the [Analytics Engine SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/) for both the report and the monthly export:

```bash
uv run scripts/analytics_report.py                 # same as: report --days 30
uv run scripts/analytics_report.py report --days 7
uv run scripts/analytics_report.py export          # ~/.local/share/fincke-dev-analytics
uv run scripts/analytics_report.py export --dir <dir>
```

The report covers views and visits by location, source, device, and network; clicks; requests under `/documents/` by path and status, bots included, from Cloudflare zone analytics for `fincke.dev`, which never reach the Function because `_routes.json` only routes `/api/analytics`; and a cross-check of the counts against Cloudflare Web Analytics, for at most the last 92 days. Suspect rows are left out of the totals and breakdowns and listed in their own section. The export writes one file per calendar month, `page-views-YYYY-MM.jsonl`, outside the repo. It is safe to run on a timer; run it at least once a month to keep history past three months. `bun run test:report` runs the export tests and needs uv.

Every export run asks for the last four calendar months and writes the answer plus every saved row it lacks, so rows that Cloudflare has since dropped stay in the file. The run exits 1 when a month fails, when the answer lacks a saved row less than 89 days old, or when a saved file had a broken line, in which case the original is kept next to it as `broken-YYYY-MM.N.keep`. A sampled answer that lacks such a row leaves the file alone. `last-full-export` holds the UTC time of the last run without a problem, and the report warns when the export folder exists but that file is missing or more than 14 days old.

The script reads `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` from the environment, falling back to `KEY=VALUE` lines in `~/.config/cloudflare/credentials`. A read-only token is enough: Account Analytics Read for the dataset and Web Analytics, plus Zone Read and Zone Analytics Read for the PDF hits.

Rows can be sampled, so count events with `SUM(_sample_interval)`, not `COUNT()`.

## Automation and Verification

### Deterministic Checks

- `bun run format:check`
- `bun run lint`
- `bun run typecheck`
- `bun run test`
- `bun run test:report`
- `bun run validate-assets`
- `bun run bundle`
- `bun run build`
- `bun run ci:check`
- `bun run browser:check`

`ci:check` is the primary CI/release gate. It runs each expensive concern once: formatting, linting, type checking, tests, asset validation, and production bundling. CI runs `test:report` as its own step before it, because Bun does not bring uv; the release workflow does not run it.

`typecheck` builds four project references: `tsconfig.app.json` (`src/`), `tsconfig.node.json` (`scripts/` and `vite.config.ts`), `tsconfig.functions.json` (`functions/`), and `tsconfig.test.json` (`tests/` and `vitest.config.ts`). ESLint covers the same files plus `eslint.config.js` and `packages/**/*.js`. The local lint rules and the Prettier config live in `packages/eslint-config` and `packages/prettier-config` and are imported by path, from `eslint.config.js` and the `prettier` key in `package.json`.

`browser:check` is the browser route gate. CI runs it in the same job, right
after `ci:check`, against a Vite preview of the bundle that `ci:check` built,
so axe, Lighthouse, and smoke screenshots exercise the exact output that
passed the deterministic checks. Each check first proves it is on the intended
route through `scripts/lib/routeIdentity.ts`: HTTP 200, the final path, the
`<title>` and canonical URL in the HTML as served, and exactly one `h1` with the
route's own heading. Lighthouse cannot report the heading or the served
document, so `scripts/lighthouse.ts` runs that check in its own Playwright
browser before each audit and also confirms the audited load ended on the route.

### Live and Manual Checks

- `bun run check-links`
  Live external-link validation. Each URL gets a `HEAD` request first and falls back to `GET` when `HEAD` throws or returns 403, 404, 405, or 501; hosts known to reject `HEAD` start with `GET`. Failures on anti-bot hosts are warnings, not errors.
- `bun run content:health`
  Asset validation plus live link check
- `bun run audit:accessibility`
  Axe scans (WCAG 2.2 AA) of every public route at 1280x720 and 390x844, plus home with the phone number open at 1280x720 and 1366x650. It also fails if an entrance class in the built CSS starts hidden under reduced motion.
- `bun run screenshots`
  Full Playwright route/viewport capture against the preview server (see `docs/screenshots.md`)
- `bun run screenshots:smoke`
  Lightweight Playwright route/viewport capture for CI browser smoke coverage, against the preview server
- `bun run lighthouse`
  Reduced-motion desktop Lighthouse audits against the preview server
- `bun run thumbnails`
  Regenerates the small WebP thumbnails under `public/assets/projects/thumbs/` that featured project cards load, from each featured project's `imagePath`
- `bun run og-image`
  Regenerates `public/assets/images/og-card.png` (1200x630 social preview) from hero content and the profile photo

### Script Sources of Truth

- `src/shared/routing/publicRoutes.ts`
  Canonical public route manifest consumed by both the router and scripts
- `src/content/assets/publicAssetInventory.ts`
  Content-owned runtime/retained/deployment asset inventory consumed by `scripts/lib/contentInventory.ts`
- `scripts/lib/siteManifest.ts`
  Re-exported site origin and public route URL helpers for screenshots, Lighthouse, and sitemap validation
- `scripts/lib/browserAudit.ts`
  Shared local browser-audit origins, output directories, and launch flags
- `scripts/lib/routeIdentity.ts`
  Expected heading per public route and the status/path/served-head/heading check shared by the browser gate scripts
- `scripts/lib/browserFrame.ts`
  Browser window header drawn above each screenshot, and its height per device kind
- `scripts/lib/changelog.ts`
  Strict `CHANGELOG.md` section reader and release tag preflight, shared by the `version` hook (`scripts/check-changelog.ts`) and the release workflow (`scripts/release-preflight.ts`). The reader ignores headings inside fenced code blocks, and the hook puts the committed version back in `package.json` when it refuses a bump.
- `scripts/lib/contentInventory.ts`
  Shared inventory of external URLs and local assets
- `scripts/lib/assetValidation.ts`
  Asset categorization and validation rules
- `scripts/lib/linkPolicy.ts`
  Hard-fail, soft-fail, and skip policy for link checks
- `scripts/lib/async.ts`
  Shared bounded-concurrency helper for script workloads that must preserve
  input ordering
- `scripts/lib/devServer.ts`
  Shared polling probe for browser scripts that need a local dev or preview
  server before they can run

### Documentation Sources of Truth

- `docs/architecture.md`
  Canonical architecture, ownership, and verification reference
- `docs/screenshots.md`
  Canonical Playwright screenshot workflow
- `dev-docs/`
  Ignored local working space for audits, templates, and implementation
  planning notes

Do not depend on `dev-docs/` for repository source-of-truth documentation.
Internal audits may reference public docs, but the maintained copy belongs in
`docs/`.

### Release Branching

- `main`
  Integration branch for ordinary development and pull requests
- `prod`
  Production branch for Cloudflare deployment
- `v*` tags
  Release intent; the release workflow validates the tag and moves `prod` directly for the latest stable tag

To cut a release:

1. On a branch, add a `## [X.Y.Z]` section with notes to `CHANGELOG.md`, then run `bun pm version patch --no-git-tag-version` (or `minor`, `major`). The `version` hook refuses the bump without that section. Keep the flag: without it, Bun wants a clean tree and then also commits and tags on the branch. The squash merge leaves that commit off `main`, so the release workflow rejects the tag.
2. If the site's look changed, recapture the portfolio screenshot, `public/assets/projects/images/portfoliov2.webp`.
3. Commit `CHANGELOG.md` and `package.json` together (the hook stages only the changelog), open a pull request, and squash-merge it into `main`.
4. Put an annotated tag on the squash commit (`git tag -a vX.Y.Z -m vX.Y.Z <commit>`) and push the tag.

The release workflow has two jobs. `verify` holds a read-only token: it checks that the tag is reachable from `main`, runs the release preflight (strict semver `vX.Y.Z` or `vX.Y.Z-<prerelease>` syntax, tag equal to the `package.json` version, a `## [version]` changelog section with notes), then installs and runs `ci:check`. `publish` holds the write token and runs no installs or project scripts: it confirms the tag still resolves to the verified commit, promotes, and creates the GitHub release from the verified notes.

Promotion applies only to the newest stable tag on `main`, read from the remote at decision time. If `prod` is an ancestor of the tag it fast-forwards. If `prod` has different history but its tree equals the tree of an ancestor of the tag, the workflow pushes a two-parent promotion commit carrying the tag's tree. Any other `prod` history is refused, and nothing is force-pushed. A rejected push is re-evaluated against the updated remote once. If `prod` already contains the tag but has a different tree, nothing moves and the release does not take the Latest label. Older stable tags publish without moving `prod` or taking the Latest label; prerelease tags create GitHub prereleases without moving `prod`.

## Tests

Tests live under `tests/` and intentionally stay small for a portfolio site.
The Vitest suite runs in Node and covers only high-signal contracts:

- authored content IDs, featured ordering, date ranges, and explicit project link/media availability
- unique technology ids, labels, and aliases, and alias lookup
- project selectors and view-model derivation
- structured date and static-prose highlighting helpers
- asset validation, the redirects for old resume URLs, the header rule for each PDF, and external-link policy helpers
- release preflight: literal changelog heading match, fenced code blocks, tag syntax, and tag/manifest agreement
- archive sort comparators, sort-state transitions, and sort URL parameters
- the analytics function's responses and the client-to-function contract, including the stored blob layout
- reports and autofixes of the local lint rules

`tests/test_analytics_report.py` covers the analytics export with Python's `unittest`, with the clock, folders, and network faked. `bun run test:report` runs it.

## Current Directory Map

```text
src/
├── app/
├── content/
│   ├── assets/
│   ├── education/
│   ├── experience/
│   ├── home/
│   ├── projects/
│   ├── technologies/
│   └── writing/
├── sections/
│   ├── education/
│   ├── experience/
│   ├── featured-projects/
│   ├── home/
│   ├── projects-archive/
│   └── writing/
├── shared/
│   ├── analytics/
│   ├── components/
│   │   ├── feedback/
│   │   ├── layout/
│   │   ├── projects/
│   │   └── ui/
│   ├── hooks/
│   ├── routing/
│   ├── types/
│   └── utils/
└── styles/
```

## Maintenance Notes

- Treat `src/content/**/*` and `scripts/lib/*` as the primary source of truth for content and operational metadata
- Prefer updating this document only when architectural ownership or shared contracts change
- Keep canonical maintainer docs in `docs/`; treat `dev-docs/` as ignored local working space only
- Do not reintroduce docs for deleted historical structures such as section-local content folders, title-based featured selectors, or string-parsed project dates
