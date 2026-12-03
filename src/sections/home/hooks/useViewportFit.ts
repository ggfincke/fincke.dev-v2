// src/sections/home/hooks/useViewportFit.ts
// shrinks the root font size so the two-column home page fits above the wave w/o scrolling

import { useLayoutEffect, type RefObject } from 'react'

import { BREAKPOINTS } from '~/shared/utils/breakpoints'

// below this the text gets too small to read, so very short windows scroll instead
const MIN_SCALE = 0.6
// layout is rem-based, so one pass is near exact; extra passes absorb rewrapping
const MAX_PASSES = 3
// how far past the viewport a fitted page may measure before it counts as overflow
const OVERFLOW_TOLERANCE_PX = 1

// * Fits the home page into the viewport on two-column layouts
// content & wave are sized in rem, so scaling the root font scales the whole
// page; stacked (single-column) layouts scroll normally & keep the default size
export function useViewportFit(
  contentRef: RefObject<HTMLElement | null>,
  waveRef: RefObject<HTMLElement | null>
): void
{
  useLayoutEffect(() =>
  {
    const root = document.documentElement
    const twoColumn = window.matchMedia(BREAKPOINTS.twoColumnQuery)
    let frame = 0

    const reset = () =>
    {
      root.style.fontSize = ''
      delete root.dataset.homeOverflow
    }

    const fit = () =>
    {
      reset()
      const content = contentRef.current
      const wave = waveRef.current
      if (!twoColumn.matches || !content || !wave) return

      // content must end where the wave starts
      const neededHeight = () =>
        content.getBoundingClientRect().bottom +
        window.scrollY +
        wave.getBoundingClientRect().height

      let scale = 1
      for (let pass = 0; pass < MAX_PASSES && scale > MIN_SCALE; pass++)
      {
        const needed = neededHeight()
        if (needed <= window.innerHeight) return

        scale = Math.max(MIN_SCALE, (scale * window.innerHeight) / needed)
        root.style.fontSize = `${scale * 100}%`
      }

      // overflow is measured, not read off the scale: a forced minimum font
      // size stalls the fit above the floor. off the floor the estimate's
      // sub-pixel residue is allowed, so a fitted page never flips to scrolling
      const tolerance = scale === MIN_SCALE ? 0 : OVERFLOW_TOLERANCE_PX
      if (neededHeight() - window.innerHeight > tolerance)
      {
        // HomePage reserves the wave's height under this flag so the page
        // scrolls w/ the wave below the content
        root.dataset.homeOverflow = ''
      }
    }

    // wait a frame so media-query driven re-renders land before measuring
    const scheduleFit = () =>
    {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(fit)
    }

    fit()
    window.addEventListener('resize', scheduleFit)
    void document.fonts.ready.then(scheduleFit)

    return () =>
    {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', scheduleFit)
      reset()
    }
  }, [contentRef, waveRef])
}
