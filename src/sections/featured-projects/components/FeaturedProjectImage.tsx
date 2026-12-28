// src/sections/featured-projects/components/FeaturedProjectImage.tsx
// featured project thumbnail: screenshots crop to fill the frame, logos sit on a mat

import type { Project } from '~/shared/types'
import { MOTION_CLASSES } from '~/shared/utils/animationConfig'
import { cn } from '~/shared/utils/classNames'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'

// props for featured project image
interface FeaturedProjectImageProps
{
  project: Project
}

// thumbnail beside the text on the stacked home page, a wide strip above it when
// the cards sit side by side. short landscape has no home fit to make room, so
// its strip takes the height the rest of the page leaves
export function FeaturedProjectImage({ project }: FeaturedProjectImageProps)
{
  const { imagePath, imageAlt } = getProjectViewModel(project)
  if (!imagePath) return null

  const { thumbnailPath, thumbnailFocus, thumbnailMat, thumbnailZoom } =
    project.feature ?? {}

  return (
    <div
      style={{ backgroundColor: thumbnailMat }}
      className="h-[4.3125rem] w-[min(35%,6.25rem)] shrink-0 overflow-hidden rounded-lg border border-[var(--border)]/60 bg-[var(--card)] lg:aspect-[1.83] lg:h-auto lg:w-full short-desktop:h-22 tight-desktop:h-[4.625rem] short-landscape:h-[clamp(2.5rem,100svh-35rem,4rem)] short-landscape:w-full"
    >
      <img
        src={thumbnailPath ?? imagePath}
        alt={imageAlt}
        loading="lazy"
        style={{
          objectPosition: thumbnailFocus,
          transformOrigin: thumbnailFocus,
          scale: thumbnailZoom,
        }}
        className={cn(
          'h-full w-full rounded-md lg:group-hover:brightness-110',
          thumbnailMat ? 'object-contain' : 'object-cover',
          MOTION_CLASSES.emphasizedFilter
        )}
      />
    </div>
  )
}
