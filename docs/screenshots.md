# Screenshot Workflow

This repo uses the built-in Playwright screenshot script in `scripts/screenshots.ts`. Treat that script as the only supported screenshot workflow unless you are intentionally replacing it.

## Quick Start

1. Install dependencies:

   ```bash
   bun install
   ```

2. Build and serve the production bundle:

   ```bash
   bun run build && bun run preview
   ```

3. Run the screenshot sweep in another terminal:

   ```bash
   bun run screenshots
   ```

The script expects the preview server at `http://localhost:4173`; set `PORT` or a full `BASE_URL` to point it elsewhere. The dev server cannot be used: every capture checks the per-route `<title>` and canonical URL that only the build writes, so `/projects` fails there.

For a lightweight route smoke pass against the same preview server, run:

```bash
bun run screenshots:smoke
```

Smoke mode captures two viewports, one phone and one laptop, so CI can verify each public route without the full visual review sweep. It fails when a route does not pass the identity check, renders an empty `main`, does not finish its entrance animations, or has an image that does not load, and when the two-column home page scrolls instead of fitting the window.

## What It Captures

- Every public route from `scripts/lib/siteManifest.ts`
- Every viewport in `FULL_VIEWPORTS`, or `SMOKE_VIEWPORTS` in smoke mode, inside `scripts/screenshots.ts`
- Full-page PNG screenshots with a browser window header drawn above the page

Both modes run with normal motion. Each capture waits until every entrance element on the page (`.animate-slide-in-up` and `.animate-slide-in-left`) is fully visible and every finite animation has finished, because reduced motion would pin those elements visible and hide a broken animation. Only the shot itself uses reduced motion, because a full-page capture briefly changes the width and can remount the home page's project cards, which would restart hidden. Normal motion is back before the next route.

A viewport's width and height describe the whole screen. The page is rendered in the height left under the browser header from `scripts/lib/browserFrame.ts`, so viewport-height layout lands where it would in a real window, and the header is then composited above the page screenshot.

Before saving, each capture confirms it is on the intended route through `scripts/lib/routeIdentity.ts` (HTTP 200, final path, served title and canonical URL, and the route's `h1`).

Output is written to the repo-root `screenshots/` directory. That directory is gitignored and meant for manual review, not source control.

Smoke output is written under `screenshots/smoke/`.

## Source of Truth

If you need to change screenshot behavior, update the script rather than this doc:

- Routes: `scripts/lib/siteManifest.ts`
- Viewports, wait timing, output naming: `scripts/screenshots.ts`
- Browser header drawn above each capture: `scripts/lib/browserFrame.ts`
- Route identity check: `scripts/lib/routeIdentity.ts`
- Local server origin, output root, and Playwright launch flags:
  `scripts/lib/browserAudit.ts`

## Review Expectations

Use screenshot runs for manual regression review of:

- home page layout across mobile, tablet, desktop, and ultra-wide widths
- `/projects` archive layout in both the split and stacked views
- overflow, clipping, spacing, and animation regressions
- route-level chrome such as skip-link positioning and page-shell spacing

## Important Notes

- `bun run screenshots` is the full manual review tool and is not part of `bun run ci:check`
- CI runs `bun run screenshots:smoke` through `bun run browser:check`, in the same job as `bun run ci:check`, and uploads `screenshots/smoke/` when that job fails
- The screenshot script polls until the local server is reachable before capturing
- For production-style route audits, use `bun run build && bun run preview` plus `bun run browser:check`
