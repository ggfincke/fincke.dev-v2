// src/shared/components/layout/SkipLink.tsx
// shared skip navigation link for page shells

import { MAIN_CONTENT_ID } from '~/shared/components/layout/PageShell'
import { SKIP_LINK_CLASSES } from '~/shared/utils/classNames'

// skip navigation link for keyboard users
export function SkipLink()
{
  return (
    <a href={`#${MAIN_CONTENT_ID}`} className={SKIP_LINK_CLASSES}>
      Skip to content
    </a>
  )
}
