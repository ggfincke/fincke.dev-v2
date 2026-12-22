// src/shared/components/layout/SkipLink.tsx
// shared skip navigation link for page shells

import type { MouseEvent } from 'react'

import { MAIN_CONTENT_ID } from '~/shared/components/layout/PageShell'
import { SKIP_LINK_CLASSES } from '~/shared/utils/classNames'

// move focus to main by hand: a native hash jump adds a keyless history entry
// that loses the scroll position on reload. main stays focusable only until
// blur or a press in it; a lasting tabindex would make the next Tab jump up
function skipToMain(event: MouseEvent<HTMLAnchorElement>)
{
  const main = document.getElementById(MAIN_CONTENT_ID)
  if (!main) return

  event.preventDefault()
  main.tabIndex = -1
  const release = () => main.removeAttribute('tabindex')
  main.addEventListener('blur', release, { once: true })
  main.addEventListener('pointerdown', release, { once: true })
  main.focus({ preventScroll: true })
  main.scrollIntoView()
}

// skip navigation link for keyboard users
export function SkipLink()
{
  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      onClick={skipToMain}
      className={SKIP_LINK_CLASSES}
    >
      Skip to content
    </a>
  )
}
