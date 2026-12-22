// src/shared/utils/breakpoints.ts
// centralized breakpoint constants for responsive behavior

// responsive breakpoint media queries & widths; query bounds are rem (px / 16)
// so they follow the visitor's default font size like tailwind's breakpoints
export const BREAKPOINTS = {
  tabletWidth: 768,
  // tailwind md; the archive swaps cards for the table
  tabletQuery: '(min-width: 48rem)',
  // tailwind lg; home page splits into two columns w/ the wave. same range
  // syntax tailwind emits, so a browser w/o it skips the columns & the fit
  twoColumnQuery: '(width >= 64rem)',
  // wide featured tier; keep in sync w/ the min-[160rem] container in HomePage
  ultraWide: '(min-width: 160rem)',
  // single-column home layout (below tailwind lg); no wave to clear, so every
  // featured tier fits
  stackedLayout: '(width < 64rem)',
  // tailwind sm; an archive card this wide has room for more of the stack
  wideCard: '(min-width: 40rem)',
  // compact home layout; keep in sync w/ @custom-variant short-desktop in globals.css
  shortDesktop:
    '(min-width: 64rem) and (max-height: 61.25rem), (min-width: 64rem) and (max-width: 79.9375rem) and (max-height: 74.9375rem)',
  // wide, short landscape home layout; keep in sync w/ globals.css
  shortLandscape:
    '(56.25rem <= width < 64rem) and (35.625rem <= height <= 42.5rem)',
  // room for a third featured card clear of the home page wave; narrower
  // two-column layouts wrap the cards taller, so width matters too
  tallViewport: '(min-width: 80rem) and (min-height: 71.875rem)',
} as const
