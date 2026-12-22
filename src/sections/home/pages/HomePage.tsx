// src/sections/home/pages/HomePage.tsx
// home page route content

import { useRef } from 'react'

import { EducationHistory } from '~/sections/education/components/EducationHistory'
import { JobHistory } from '~/sections/experience/components/JobHistory'
import { FeaturedProjects } from '~/sections/featured-projects/components/FeaturedProjects'
import { About } from '~/sections/home/components/About'
import { DecorativeWave } from '~/sections/home/components/DecorativeWave'
import { Hero } from '~/sections/home/components/Hero'
import { SocialLinks } from '~/sections/home/components/SocialLinks'
import { WritingList } from '~/sections/writing/components/WritingList'
import { useViewportFit } from '~/sections/home/hooks/useViewportFit'
import { PageShell } from '~/shared/components/layout/PageShell'

// home page route content w/ decorative effects
export function HomePage()
{
  const contentRef = useRef<HTMLDivElement>(null)
  const waveRef = useRef<HTMLDivElement>(null)
  useViewportFit(contentRef, waveRef)

  return (
    <div className="relative min-h-screen overflow-hidden [--wave-height:10.75rem] short-landscape:min-h-dvh in-data-home-overflow:pb-[var(--wave-height)]">
      {/* short desktops center content in the space above the wave;
          --wave-height (set on the wrapper) also sizes DecorativeWave. paper has
          its own margins, & the extra padding cost a4 landscape a blank page */}
      <PageShell className="relative py-12 short-desktop:flex short-desktop:min-h-[calc(100vh-var(--wave-height))] short-desktop:flex-col short-desktop:justify-center short-desktop:py-5 short-landscape:px-6 short-landscape:pt-4 short-landscape:pb-14 min-[160rem]:max-w-[87.5rem] print:py-0!">
        <div
          ref={contentRef}
          className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20 short-landscape:grid-cols-2 short-landscape:gap-7"
        >
          <div className="min-w-0 space-y-6 short-desktop:space-y-3 short-landscape:space-y-2.5">
            <Hero />
            <About />
            <EducationHistory />
            <WritingList />
            <SocialLinks />
          </div>

          <div className="pt-2 lg:pt-11 short-desktop:pt-0 short-landscape:pt-0.5">
            <JobHistory />
            <div className="mt-10 min-[1728px]:mt-12 short-desktop:mt-6 short-landscape:mt-4">
              <FeaturedProjects />
            </div>
          </div>
        </div>
      </PageShell>

      <DecorativeWave ref={waveRef} />
    </div>
  )
}
