// src/shared/utils/breakpoints.ts
// centralized breakpoint constants for responsive behavior

// responsive breakpoint media queries; bounds are rem (px / 16) so they follow
// the visitor's default font size like tailwind's breakpoints
export const BREAKPOINTS = {
  // tailwind lg; home page splits into two columns w/ the wave. same range
  // syntax tailwind emits, so a browser w/o it skips the columns & the fit
  twoColumnQuery: '(width >= 64rem)',
  // wide, short landscape home layout; keep in sync w/ globals.css
  shortLandscape:
    '(56.25rem <= width < 64rem) and (35.625rem <= height <= 42.5rem)',
} as const
