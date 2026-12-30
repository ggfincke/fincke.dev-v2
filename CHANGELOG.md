# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.15.0] - 2026-12-28

### Added

- Added DealShare, R-TCP, Earmuff, the cloud computing projects and the reliable UDP projects
- Added a Minecart v2 dashboard screenshot and a new Coral screenshot
- Let a project card show a logo on a matching background instead of cropping it

### Changed

- Featured Coral, Minecart v2 and MDX Preview on the home page, with SwimMate v2 fourth on phones
- Updated the tagline, about text, social card and resume to focus on AI infrastructure, backend systems and developer tools
- Rewrote Minecart v2 around its private AWS pilot
- Expanded the OPTIMUS entry with its fine-tuning details and corrected its dates
- Retried Lighthouse in CI when only the performance score misses

### Fixed

- Corrected figures and claims in several older projects, including the pass@k study, FF7 and TCGhub
- Credited the 12x comparison speedup to the Westinghouse terminal app instead of DocMon

## [2.14.0] - 2026-12-24

### Added

- Added a page link, a one-line summary and details grouped by topic to every project
- Added three project cards in a row to the desktop home page, with all four in one list on phones
- Showed a short message with a reload link and the resume when a page's scripts never start

### Changed

- Rebuilt `/projects` as a sortable list beside a details pane, with full-screen details on phones
- Checked the project records against their repositories, updated versions and counts, and corrected claims the code didn't support
- Replaced the SwimMate, FF7 and portfolio screenshots
- Updated dependencies, including React 19.3, Vitest 5 and Bun 1.5
- Extended the accessibility checks to a phone size and the open phone number

### Removed

- Removed the old project table, its expandable rows and the emoji status legend

### Fixed

- Printed every project from `/projects` and stopped cutting off job descriptions on the home page
- Relaxed the PDF security policy so the resume displays at full size in Safari before 17.6
- Returned a real 404 for missing files under `/static`
- Kept every saved row in the analytics export and reported failed months

## [2.13.4] - 2026-12-05

### Added

- Tracked contact clicks from the social links, the phone reveal and the About email link
- Grouped each visit's analytics events with a per-tab visit id, and added `?notrack` to stop counting a browser
- Recorded the visitor's network on page views and flagged requests that don't come from a browser
- Added `scripts/analytics_report.py` for analytics reports and monthly exports past the three-month retention

### Changed

- Pointed the resume PDF's fincke.dev link at `?utm_source=resume` so visits from it get a source

### Fixed

- Redirected old resume URLs (`resume.pdf`, `resume-master.pdf`, `resume-selected.pdf`) to the current resume

## [2.13.3] - 2026-12-03

### Changed

- Updated the resume PDF and aligned the Westinghouse description with it, covering the Windows comparison app and DocMon

### Removed

- Removed the unused Databricks entry from the technology registry

## [2.13.2] - 2026-12-03

### Changed

- Moved the expected Pitt graduation to December 2027 and updated the resume PDF to match, with the Westinghouse internship in past tense

### Removed

- Removed the outdated, unlinked `resume-master.pdf`

## [2.13.1] - 2026-12-03

### Fixed

- Allowed the Cloudflare Web Analytics beacon in the Content-Security-Policy, which 2.13.0 blocked

## [2.13.0] - 2026-12-02

### Added

- Added security headers on every static response, including a strict Content-Security-Policy, and cached content-hashed build files for a year
- Served a real `/favicon.ico` and preloaded the projects archive chunk on `/projects`

### Changed

- Rewrote the About and Westinghouse copy in past tense, marked Conduit paused, and fixed tag and copy drift across projects
- Served archive detail images and school logos as WebP (7.07 MB down to 0.79 MB)
- Moved to Bun 1.4.5
- Skipped analytics for bots and automated browsers, grouped www and bare referrers as one source, and answered non-POST requests to the analytics endpoint with 405

### Fixed

- Kept the right document title across routes and errors, started fresh visits at the top, and showed friendly error copy in production
- Kept archive tooltips inside the window on phones, wrapped long bullet text, reserved space for detail images, and stopped sorting from re-fading rows and open panels
- Centered the year on archive cards and showed more technology pills on wider cards
- Kept the revealed phone number above the wave and stopped education rows from clipping on small screens
- Made layout breakpoints follow the browser's default font size
- Restored button hover and transition styling, kept focus outlines in forced-colors mode, raised focus ring contrast, and added print styles

### Security

- Bumped react-router past its advisories and added a weekly `bun audit --prod` check

## [2.12.5] - 2026-11-27

### Added

- Recorded which site or campaign each page view came from and whether it was on a desktop, tablet, or phone

## [2.12.4] - 2026-11-27

### Security

- Upgraded dev tooling to clear 31 of 32 dependency advisories; the remaining zod 3.x advisory waits on lighthouse and `prettier-plugin-brace-style`

## [2.12.3] - 2026-11-27

### Changed

- Split the release workflow into a read-only verify job and a publish job that only runs once the tag, `package.json` version, and changelog notes check out
- Pinned every GitHub Action to a commit SHA and added Dependabot to keep the pins current
- Ran CI as one job that reuses its build for the browser checks
- Checked each route's status, final URL, and heading during the accessibility, Lighthouse, and screenshot runs
- Documented the actual release flow in the README and architecture docs

### Fixed

- Retried a release promotion once when prod moved, and marked a release as latest only when it is the newest stable tag

## [2.12.2] - 2026-11-27

### Fixed

- Failed asset and content checks on a directory referenced as an asset or a missing or malformed JSON-LD block, and ignored commented-out sitemap entries
- Wrote the social preview card only after it renders cleanly
- Bounded dev server probes, screenshot waits, and image decodes with real deadlines, and settled full screenshots on finished animations
- Retried link checks once on rate limits, server errors, and network failures
- Looked past draft releases when reading project versions, and showed the release or authored version on project badges

## [2.12.1] - 2026-11-27

### Added

- Added a compact home layout for short landscape screens such as phones turned sideways

### Changed

- Served small WebP thumbnails on the featured home cards (about 56KB instead of 1.5MB) and inset the card text slightly where it sits under the image

### Fixed

- Kept the home and archive layouts inside narrow and short windows, including with a larger default font size
- Kept the scroll position when sorting the projects archive and restored scroll on route changes
- Updated the canonical, Open Graph, and Twitter tags on client-side navigation
- Showed a loading state while the projects archive loads and a reload button if it fails
- Made skill tooltips hoverable, kept them inside the window, and let a click or key press reopen them
- Returned focus to the phone button on Escape and stopped the expand toggle from animating under reduced motion
- Applied featured thumbnail focal points on short landscape screens

## [2.12.0] - 2026-11-24

### Added

- Track page views by approximate country, state, and city without storing IP addresses or setting cookies
- Count clicks on the résumé and project links, with project counts broken down by destination type

### Fixed

- Report blocked X and Instagram link checks as warnings so automated content checks can finish

## [2.11.0] - 2026-10-28

### Added

- Fit the home page to the window without scrolling on two-column layouts: short laptop and landscape tablet screens get a compact layout, and the root font scales down when content would otherwise run into the wave
- Showed three featured projects side by side on short screens, each with a cropped thumbnail (per-project `thumbnailFocus`) and a one-line `shortTagline`
- Framed screenshot captures in a Chrome window header so the page area matches a real browser, added landscape iPad and common Windows laptop viewports, and reported whether each page scrolls

### Changed

- Replaced the decorative wave with the three-ribbon wave from 456code, anchored to the bottom of the window so the whole wave shows on every two-column layout
- Listed every featured project on single-column (phone and portrait tablet) layouts
- Updated the 456code tagline, bullet points, and icon
- Replaced the Tier List Builder screenshot with a ranked board from the current UI

### Fixed

- Rendered skill tooltips in a portal so animated rows can't misplace or clip them, and flipped the arrow when the tooltip opens below its pill
- Loaded lazy images before full-page screenshots so below-the-fold thumbnails are no longer blank

## [2.10.5] - 2026-10-18

### Added

- Added a Writing section to the home page listing published Medium articles
- Featured Tier List Builder on the home page via a new `tall` feature tier that only shows when the viewport has room for it (≥1280px wide and ≥1150px tall)
- Added a 1200x630 social preview card (`bun run og-image`) and pointed `og:image`/`twitter:image` at it
- Emitted a `projects.html` build output w/ route-specific title, description, and canonical tags for `/projects`
- Added `image` and `alumniOf` to the JSON-LD person data

### Changed

- Updated the hero tagline, About copy, and meta description to reflect the M.S. CS program at Pitt
- Rewrote the SwimMate v2 tagline to lead with its hybrid-RAG pipeline and offline eval harness
- Kept hero tagline segments intact when wrapping on narrow screens
- Updated the 456code project image to its current Fincke Ocean app icon
- Bumped Coral to v0.17.1 and Tier List Builder to v1.0.0-alpha.4
- Project versions now come from each public repo's newest GitHub release at build time (authored `version` is the fallback for private repos or failed lookups), replacing the per-visitor GitHub API call in the projects archive

### Fixed

- Hid the decorative wave on narrow, shorter desktop windows (under 1280px wide and 1200px tall) where it covered home page content

## [2.10.4] - 2026-10-12

### Added

- Added Minecart v2, CodeViz (SteelHacks 2026), and the Multi-Agent Worker Broker to the projects archive

### Changed

- Updated the Westinghouse experience entry and About copy with legacy-system integration and DocMon work
- Refreshed Coral (v0.17.0), Tier List Builder (v1.0.0-alpha.3), MDX Preview, mdx-forge, Agentic Scratch, SwimMate v2, FF7 Decompilation, 456code, and the skills repository with current details
- Marked Minecart v1 as archived and superseded by Minecart v2
- Updated the linked resume PDF to the current default internship version

## [2.10.3] - 2026-08-14

### Changed

- Refined the Westinghouse experience entry and updated 456code's project chronology
- Refreshed the React, Vite, ESLint, TypeScript, Tailwind, Lighthouse, Playwright, and Vitest toolchain

### Fixed

- Kept the decorative wave clear of short debug-banner viewports while preserving it on full-height screens
- Preserved lazy project-detail mounting and tooltip/release badge behavior under the upgraded React lint rules

## [2.10.2] - 2026-08-12

### Added

- Added 456code to the projects archive with public repository attribution and current technical details

### Changed

- Refreshed Westinghouse experience, About copy, SEO metadata, and current project information
- Updated the linked resume PDF to the active Spring 2027 version

## [2.10.1] - 2026-07-24

### Changed

- About copy now leads with the Westinghouse Software Developer Intern role and document-retrieval focus, after Scale AI
- Reworded Westinghouse and Scale AI experience blurbs; dropped `postgresql` from the Scale AI tech tags
- Refreshed the resume PDF

## [2.10.0] - 2026-07-18

### Added

- New projects: Cartographer, mdx-forge, Repo Explainer and others
- Archive status legend for project statuses
- Tappable mobile cards in the projects archive
- URL-backed sorting state for the projects archive

### Changed

- Refreshed several project entries and updated the resume
- Sorted the archive Year column by project start date
- Added missing repository link for Coral
- Bumped Prettier toolchain and pruned dependency overrides to reformat union types

### Fixed

- Restricted hover affordances to linked cards only; added external markers to job links
- Improved page titles, touch targets, and tooltip escape accessibility
- Resolved dark color-scheme issues and fixed stacked featured cards on mobile viewports

## [2.9.6] - 2026-07-01

### Changed

- Bumped dependencies within their existing semver ranges (React, React Router, Vite, Vitest, Playwright, typescript-eslint, and others); left `prettier` pinned at 3.8.3 since 3.9.4 collapses multi-line union types onto one line, conflicting with this codebase's formatting

### Fixed

- Content Health no longer fails on Tier List Builder's intentionally private repo link; `check-links` downgrades a known-private repo's non-2xx response to a warning instead of a failure, matching the existing anti-bot-host policy

## [2.9.5] - 2026-06-14

### Added

- `bun`, `opencv`, `easyocr`, and `pytorch` technology registry entries
- Coral promoted to a featured project (taking Minecart's place in the featured set)

### Changed

- Audited every project entry against its source repository and reworded taglines, bullets, and technology tags to match the shipped code; sharpened SwimMate v2, Loom, Coral, and InStock toward the AI-infrastructure narrative (measured hybrid-vs-dense retrieval, provider-neutral generation, local RAG search, CV captcha solving)
- Surfaced previously-unlisted work across entries (SwimMate v2 eval harness, Coral semantic search and tool-call repair, MDX Preview CommonMark/strict-MDX split, Portfolio v2 verification pipeline, TCGhub Express backend, Reactive Workbench test suite, Portfolio v1 theme system)
- Featured projects reordered to SwimMate v2 -> Coral -> MDX Preview; MDX Preview moved to the `wide` tier so standard screens show two featured cards and ultra-wide shows three
- Trimmed Coral's highlighted technologies to lead with Ollama, React Ink, and CLI, dropping the redundant `react` tag

### Fixed

- Removed reviewer-detectable overclaims: Coral's Vitest claim (uses `node:test`) plus stale file/LOC counts, Tier List Builder's nonexistent heatmap view and "Convex in development" status, Reactive Workbench's action-type count (14, not 15+), Conduit's Apple Music "OAuth" framing (MusicKit + developer JWT) and uncommitted component library, TrackBasket and InStock technology tags with no backing code, TCGhub's mocked "live data integration" and absent `python`, SwimMate v1's overstated live watch metrics, and USBAP's analysis/arbitrage framing
- Corrected stale end dates (InStock, USBAP, opencode-to-ccusage) and several technology lists

## [2.9.4] - 2026-06-08

### Added

- Three new projects: Coral (local-first CLI/TUI coding agent on Ollama), FF7 Decompilation (matching PS1-to-C decompilation), and Conduit (Spotify/Apple Music playlist bridge), with their supporting technology registry entries and `PROJECT_IDS`
- `StaggeredItem` wrapper and `getStaggerProps` helper centralizing the slide-in entrance and stagger-delay shared across home and archive list items

### Changed

- Expanded the Tier List Builder, SwimMate v2, Minecart, and Hopper entries (bullets and taglines) and bumped the MDX Preview install count to 7,000+
- Minecart status moved from `live` to `in-development`; paused SwimMate v2 and Hopper entries now use an `end` date instead of `isCurrent`
- Refreshed the resume PDF
- Deduplicated the mobile and desktop expanded project-details markup into shared subcomponents (summary, description, technologies, links, image preview)
- Featured-project lists are precomputed at module load so `getFeaturedProjects` returns stable references, dropping the now-redundant `useMemo` in `FeaturedProjects`
- Smoke screenshots default to the preview server port (4173) instead of the dev port (5173) so local runs match how CI serves the production build; full mode still defaults to 5173
- `validate-assets` prints every section through a single generic `printFileSection` helper with per-category formatters

### Fixed

- `SkillTooltip` includes the stable `targetRef` in its positioning effect dependencies and drops the `eslint-disable`

## [2.9.1] - 2026-05-15

### Fixed

- Stabilized the Lighthouse browser CI gate by auditing preview output with desktop/provided-throttling settings, avoiding shared-runner CPU simulation flakes while preserving the route score thresholds

## [2.9.0] - 2026-05-15

### Changed

- Migrated the project runtime and package manager to Bun 1.3 (`packageManager: bun@1.3.13`); dropped `tsx` in favor of Bun's native TypeScript execution and replaced `package-lock.json` with `bun.lock`
- CI, content-health, and release workflows now provision Bun via `oven-sh/setup-bun` and run `bun ci` / `bun run` scripts
- Release workflow now promotes stable releases by pushing the tagged commit directly to `prod` (latest-stable-tag and matching-tree guards) instead of opening a promotion pull request

## [2.8.1] - 2026-05-05

### Fixed

- Release workflow now opens a protected-branch promotion pull request for stable `prod` releases instead of pushing directly to `prod`

## [2.8.0] - 2026-05-05

### Added

- `deepFreeze` helper and explicit `readonly` content contracts; authored content (education, experience, home, projects, technologies) is now deep-frozen and adopts `satisfies`
- Canonical public route manifest (`src/shared/routing/publicRoutes.ts`) shared by the router and scripts, with child paths derived from a single source
- Public asset inventory at the content boundary: `publicAssets.ts` (UI-facing paths) split from `publicAssetInventory.ts` (script metadata)
- Axe accessibility audit script (`scripts/accessibility.ts`) with shared `browserAudit` lib, `async` helper, and route-aware audit helpers running in parallel
- Browser-verification CI job and hardened release tag promotion to prod
- `getTechnologyDisplay` registry helper used by `SkillPill`
- Cached project view models per project record; `imagePath` exposed on the view model
- `ExpandToggle` adopted on mobile project cards with semantic `<article>` shell and dedicated expand button
- `~/scripts` path alias and centralized repo-root paths for scripts

### Changed

- Sections wired to the new content modules and asset metadata
- Project archive titles promoted to `h3` in archive rows
- `SkillPill` restored to button semantics for tooltip access; tech overflow and brand icons drop fake button roles
- ESLint scoped per target with stricter CI enforcement and `jsx-a11y` configured for `tsx` tests
- Node `tsconfig` no longer pulls in the DOM lib; Vitest `tsx` pattern broadened
- Lighthouse error reporting tightened; unused mapper index dropped
- Vitest scope trimmed to focused node-only suites for portfolio scope
- Screenshots, link-checker, and lighthouse scripts refactored around the shared route manifest and browser-audit primitives
- Documentation refreshed to cover content contracts, browser checks, and the dev-docs working-space boundary

### Fixed

- Screenshots script waits for staggered rows to attach and drains finite Web Animations across frames before capturing, so lazy route chunks and the `useMediaQuery` mobile/desktop branch swap can no longer leave desktop projects screenshots empty at certain viewport widths

### Removed

- `NestedInteractionBoundary` component (no longer needed after archive card refactor)
- UI-rendering test suites (`appChrome`, `navigationContracts`, `projectCollaborators`, `projectSurfaces`, `projectsArchiveInteractions`, `aboutHighlighting`, `matchMedia`, `render`) in favor of node-only contract tests

## [2.7.1] - 2026-05-04

### Fixed

- Slimmed vertical inset on card hover backdrops so the effect doesn't look disproportionately thick around short rows like education cards

## [2.7.0] - 2026-05-03

### Added

- Education section on home page with `EducationCard`, `EducationHistory`, and `SchoolLogo` components, typed education content, and Penn State / Pitt logo assets
- Tier List Builder project entry and image asset
- Sortable desktop table column headers on the projects archive (`SortableHeader` component, `projectSort` utility)
- `NestedInteractionBoundary` for safer nested interactive elements
- Click-to-reveal phone contact in social links
- Local brand icon set: `BrandIcon`, `EmailIcon`, `PhoneIcon`, `InstagramIcon`, `LinkedInIcon`, `MediumIcon`, `XIcon`, `YouTubeIcon` (plus refreshed `GitHubIcon`)
- Shared CLI formatting helpers (`scripts/lib/cliFormat.ts`) and dev-server health checks (`scripts/lib/devServer.ts`) for content tooling
- Per-host concurrency in the link checker
- `textHighlight` utility with regression tests; new `dateSpan` and `textHighlight` test coverage
- Path-alias barrel exports for school logos and job history assets

### Changed

- Refreshed home page bio, highlights, and resume assets
- Updated MDX Preview project details and promoted Tier List Builder into the archive
- Updated Westinghouse experience to reflect current role
- New public resume path (`garrett_fincke_resume.pdf`) and refreshed `resume-master.pdf`
- Stronger type safety for education content and project ID constants
- Standardized barrel exports with path aliases across content and shared modules
- Simplified card layouts (`FeaturedProjectCard`, `JobCard`, `ProjectMobileCard`)
- More resilient GitHub release badge caching in `VersionBadge`
- Cached project technology lookups in selectors
- Reusable project link rendering via expanded `ProjectLinks`
- Stronger asset inventory validation and dev-server checks for browser scripts
- Added `npmjs.com` to anti-bot hosts in link policy
- Reverted screenshots dev-server port to `5173`

### Removed

- `resume-selected.pdf` (replaced by `garrett_fincke_resume.pdf`)

## [2.6.0] - 2026-03-29

### Added

- Centralized technology registry replacing the old skills index and skill-to-project mappings
- Vitest infrastructure with jsdom environment and comprehensive test suite (content contracts, selectors, view models, date formatting, link policy, asset validation, technology registry, UI rendering)
- New shared components: `PageShell`, `SkipLink`, `ActionLink`, `ExternalLink`, `IconLink`, `FullScreenMessagePage`, `ProjectIdentity`, `ProjectTechnologies`, `ProjectCollaborators`, `ProjectExpansionPanel`
- Shared utilities: `dateSpan`, `linkProps`, `projectViewModel`, `interaction`, `animationConfig`
- Content-health CI workflow for automated content validation
- Script libraries: `assetValidation`, `contentInventory`, `linkPolicy`, `siteManifest`
- Architecture and screenshots documentation (`docs/`)
- Split shared types into focused modules: `dates`, `home`, `technology`

### Changed

- Hero subtitle simplified to "Software Engineer · Pittsburgh, PA" with muted styling
- About section heading removed; uses `aria-label` instead of `aria-labelledby`
- Restructured all section components to use technology registry, shared project components, and new utilities
- Replaced `techColors` and `renderCollaborators` with new utility modules
- Migrated project entries to use technology registry references
- Simplified `App.tsx` with new `HomePage` module and updated router configuration
- Refactored `SkillPill`, `ProjectLinks`, `InteractiveCard`, and archive components
- Consolidated content barrel exports and updated selectors
- Streamlined CI and release workflows
- Refactored validation and link-checking scripts with shared script utilities

### Removed

- `techColors.ts`, `renderCollaborators.tsx`, `skillMappings.ts`, `skills/index.ts`
- `FeaturedProjectHeader`, `FeaturedProjectTechnologies`, `JobTechnologies` components
- `projectSort.ts` utility
- `featured.ts` selector (consolidated into `selectors.ts`)
- `content/index.ts` barrel (replaced by direct imports)

## [2.5.0] - 2026-03-29

### Added

- GitHub Actions CI/CD: lint/build on push, tag-based release workflow
- Projects archive: clickable rows, staggered animations, expand/collapse transitions
- Mobile cards: inline status circles, tech pills, and project links
- Shared `@ggfincke/eslint-config` and `@ggfincke/prettier-config` packages
- Error boundaries, 404 page, lazy-loaded routes, skip-nav links
- SEO: structured data, canonical link, `robots.txt`, `sitemap.xml`
- A11y: keyboard-accessible tooltips, ARIA attributes, `jsx-a11y` plugin
- Vendor chunk splitting and `loading="lazy"` on images
- Dev scripts: screenshots, link checker, asset validator, Lighthouse
- `ExternalLink` type and `additionalLinks` on projects
- New projects: MDX Preview, OpenCode to ccusage, Reactive Workbench, SwimMate v2

### Changed

- Migrated codebase to Allman brace style and removed semicolons
- Consolidated UI: shared icons, `TechPills`, CSS vars, simplified component APIs
- Refactored content barrel exports, routing, and utility patterns
- Polished projects archive table layout, hover effects, and expand styling
- Promoted MDX Preview to featured, expanded tech color system to 6 categories
- Ultra-wide breakpoint bumped to 2560px, tighter responsive spacing
- Updated resume PDFs and project descriptions

### Removed

- `.prettierrc` (replaced by shared config)
- `tslib`, `--comments` CSS var, `useTableResponsive` hook

## [2.4.11] - 2026-03-29

### Added

- GitHub Actions CI workflow for lint, format check, typecheck, and build
- Release workflow for tag-based GitHub Releases with changelog extraction

## [2.4.10] - 2026-03-29

### Added

- Staggered slide-in animations and expand/collapse keyframes on projects archive
- Full-row click and keyboard support on desktop table rows and mobile cards
- Status circles, tech pills, and project links on mobile cards

### Changed

- Highlight regex sorts patterns longest-first to fix partial keyword matches
- Tighter table padding, accent hover effects, and row expand styling
- Updated `resume-selected.pdf`

## [2.4.9] - 2026-03-28

### Added

- `@ggfincke/eslint-config` and `@ggfincke/prettier-config` shared packages
- `format:check` and `lint:fix` npm scripts

### Changed

- Migrated codebase to Allman brace style and removed semicolons
- Refactored all components, content, types, and utilities for new code style

### Removed

- `.prettierrc` (replaced by shared config)

## [2.4.8] - 2026-02-26

### Changed

- Updated `resume-master.pdf` and `resume-selected.pdf`

## [2.4.7] - 2026-02-09

### Added

- Error boundaries, 404 page, and lazy-loaded `/projects` route
- Skip-to-content links, ARIA attributes, and keyboard-accessible tooltips
- SEO essentials: structured data, canonical link, `robots.txt`, `sitemap.xml`
- Vendor chunk splitting and `loading="lazy"` on featured images
- Shared `TechPills` component and consolidated icon barrel

### Changed

- UI consolidation: extracted CSS vars, simplified component APIs
- Content cleanup: normalized dates, deduplicated skills, updated statuses

## [2.4.6] - 2026-02-09

### Added

- Error boundary (`ErrorFallback`) and 404 page (`NotFoundPage`) for unmatched routes
- Lazy-loaded `/projects` route for smaller initial bundle
- Skip-to-content links on both pages for keyboard navigation
- `eslint-plugin-jsx-a11y` with recommended rules
- Vendor chunk splitting (react, react-dom, react-router-dom)
- SEO: JSON-LD structured data, canonical link, `robots.txt`, `sitemap.xml`, theme-color meta
- Keyboard-accessible skill tooltips with `role="tooltip"`, `aria-describedby`, and focus/blur handlers
- `aria-hidden` on decorative SVG icons, `aria-expanded` on expand toggles
- CSS custom properties for tech category background colors
- `loading="lazy"` on featured project images

### Changed

- Consolidated `ArrowIcon` into `src/shared/components/ui/icons/` barrel
- Simplified `VersionBadge` with `AbortController` and direct `sessionStorage` caching
- Replaced `useTableResponsive` hook with inline `useMediaQuery` call
- Rewrote `extractLatestMonth` sort utility for clarity (segment-based parsing)
- Inlined default class strings in `InlineLink` and extracted `BASE_CLASSES` in `InteractiveCard`
- Normalized date ranges to en-dashes, deduplicated CNN skill entry, recategorized Web Scraping
- Extracted shared `EMAIL` constant, removed unused `tagline` from `HeroContent`
- Featured project selector now preserves declared title order
- Replaced `--comments` CSS variable references with `--muted`
- Removed unused `slideInRight` animation, added `animate-fadeIn` to reduced-motion rule
- Fixed `staggerDelay` floating-point precision with `toFixed(2)`
- Twitter meta tags corrected from `property` to `name`
- Phone link updated to E.164 format (`tel:+1...`)

### Removed

- `tslib` dependency (unused)
- `--comments` CSS variable
- `useTableResponsive` hook (replaced by `useMediaQuery`)
- `role="status"` from `StatusBadge` (incorrect usage)

## [2.4.5] - 2026-02-08

### Added

- Dev scripts: `screenshots` (Playwright), `check-links` (crawl + validate), `validate-assets` (image audit), `lighthouse` (performance report)
- npm script entries for all dev scripts plus `analyze` (vite-bundle-visualizer)
- Dev dependencies: playwright, lighthouse, chrome-launcher, tsx, vite-bundle-visualizer, tslib
- `.gitignore` entries for `screenshots/` and `reports/` output directories

## [2.4.4] - 2026-02-08

### Changed

- Flattened `JobHistory` and `FeaturedProjects` from `<section>`/`<ol>` wrappers into fragment children for tighter layout control
- Bumped ultra-wide breakpoint from 1920px to 2560px (with min-height 1400px guard for JobHistory)
- Constrained `<main>` max-width to 1400px at 2560px+ viewports
- Tightened right-column spacing at 1728px+ breakpoint
- Featured project image restyled: larger container, `object-contain` fit, brightness hover instead of transform
- Tech pills prevent wrapping on `lg+` with `shrink-0` overflow badge

## [2.4.3] - 2026-02-08

### Added

- New skill mappings and tech colors for esbuild, Vitest, and Comlink

### Changed

- Rewrote MDX Preview project description, technologies, and bullet points to reflect current feature set
- Promoted MDX Preview to featured projects list (replaces TrackBasket)
- Added VS Code Marketplace and Open VSX links to MDX Preview via `additionalLinks`
- Updated MDX Preview screenshots (`vsc-mdx.png`, `vsc-mdx-ex.gif`)

## [2.4.2] - 2026-02-08

### Added

- `ExternalLink` type and `additionalLinks` field on `Project` for arbitrary external links beyond repo/live
- `ProjectLinks` component renders additional link buttons (button variant) and icon links (icon variant)
- VS Code Marketplace label detection in `getLiveLabel` for marketplace URLs

### Changed

- `ProjectExpandedDetails` and `ProjectTableRow` now pass `additionalLinks` to `ProjectLinks`

## [2.4.1] - 2026-01-04

### Added

- New projects: `MDX Preview for VS Code`, `OpenCode to ccusage`, `Reactive Workbench`, and `SwimMate v2` (full-stack with Django + PostgreSQL + pgvector + iOS/watchOS)
- Project images: `swimmatev2.png`, `vsc-mdx.png`, `vsc-mdx-ex.gif`
- Resume LaTeX source (`master.tex`)

### Changed

- Featured projects now showcase SwimMate v2
- Expanded tech color system from 4 to 6 categories (language, framework, infra, data, tooling, platform)
- Updated resume PDF and project descriptions

## [2.4.0] - 2025-12-17

### Added

- `Reactive Themes` VS Code extension project entry plus new skill mappings for the extension stack (VS Code API, minimatch, Mocha)
- `useMediaQuery` hook powering ultra-wide layouts so 4K users see an extra featured project card and expanded job history

### Changed

- Consolidated site content into `src/content/*` with barrel exports for home, experience, projects, and skills; updated selectors and imports to use the shared content hub
- Refined About section copy and refreshed both resume PDFs to reflect the latest personal details
- Updated featured project imagery with hover depth/glow and normalized project/technology labeling (TrackBasket tagline, TypeScript pill)

## [2.3.0] - 2025-10-07

### Added

- Portfolio Website v2 project entry with full details and screenshot
- New technologies to color mapping: Vite, React Router, ESLint, Prettier

### Changed

- Portfolio Website v1 project renamed and marked as complete/retired
- FeaturedProjectTechnologies "+X more" text now uses `inline-flex` for better alignment
- Updated Portfolio v1 status from "live" to "complete" with retirement note

## [2.2.0] - 2025-10-07

### Added

- Staggered slide-in animations for page sections and list items
- Respect for `prefers-reduced-motion` accessibility setting

### Changed

- Hero, About, and SocialLinks animate from left on page load
- JobHistory and FeaturedProjects sections animate from right with staggered item reveals
- Updated collaborator text to include "with" prefix in ProjectTableRow

## [2.1.0] - 2025-10-05

### Added

- Semantic color system based on Material Theme Ocean HC palette (cyan, green, blue, purple, yellow, red)
- Technology pill color categorization by type (languages, frameworks, backend, AI/data)
- Keyword syntax highlighting in About section
- `techColors.ts` utility mapping 100+ technologies to semantic categories

### Changed

- Hero and headings now use cyan accent
- Tagline split into white and yellow segments
- Links styled with red accent and smooth hover transitions
- Job titles highlighted in yellow, company names in white
- Technology pills use category-based colors with semi-transparent backgrounds
- Experience section refactored to use `SkillPill` component throughout

## [2.0.0] - 2025-10-04

### Changed

- Complete website redesign: rebuilt fincke.dev with a focus on minimalism and simplicity
- Framework overhaul: built with Vite 7, React 19, and React Router 7 for pure client-side architecture
- Styling: single, unified color scheme using Tailwind CSS 4 design tokens
- Architecture: streamlined sections-based component organization with minimal dependencies
- New repository representing a major shift toward simplicity and client-side minimal architecture
