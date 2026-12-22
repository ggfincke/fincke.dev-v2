// src/sections/home/components/SocialLinks.tsx
// social media links w/ icons

import { useEffect, useRef, useState } from 'react'

import type { SocialLink } from '~/shared/types'
import { SOCIAL_LINKS, SOCIAL_LINKS_CONTENT } from '~/content/home'
import { trackAnalyticsEvent } from '~/shared/analytics/track-event'
import { IconLink } from '~/shared/components/ui/IconLink'
import {
  EmailIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MediumIcon,
  PhoneIcon,
  XIcon,
  YouTubeIcon,
} from '~/shared/components/ui/icons'
import { ANIMATION_DELAYS } from '~/shared/utils/animationConfig'
import { ICON_LINK_CLASSES } from '~/shared/utils/classNames'

const iconClass = 'h-6 w-6'

// pad hit areas to ~40px while the negative margin keeps the visual layout
const TOUCH_TARGET_CLASSES = 'block p-2 -m-2'

// map social link types to icon components
const SOCIAL_ICON_MAP = {
  email: () => <EmailIcon className={iconClass} />,
  github: () => <GitHubIcon className={iconClass} />,
  instagram: () => <InstagramIcon className={iconClass} />,
  linkedin: () => <LinkedInIcon className={iconClass} />,
  medium: () => <MediumIcon className={iconClass} />,
  phone: () => <PhoneIcon className={iconClass} />,
  twitter: () => <XIcon className={iconClass} />,
  youtube: () => <YouTubeIcon className={iconClass} />,
}

// click-to-reveal phone button; defer constructing the tel: URL until reveal
function PhoneRevealButton()
{
  const [revealed, setRevealed] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() =>
  {
    if (!revealed)
    {
      return
    }

    function handlePointerDown(event: PointerEvent)
    {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      )
      {
        setRevealed(false)
      }
    }
    function handleKey(event: KeyboardEvent)
    {
      if (event.key === 'Escape')
      {
        // the focused call link is about to unmount; keep focus on its trigger
        if (containerRef.current?.contains(document.activeElement))
        {
          buttonRef.current?.focus()
        }
        setRevealed(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKey)
    return () =>
    {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKey)
    }
  }, [revealed])

  // only a reveal counts as a contact click; hiding the number again doesn't
  function handleToggle()
  {
    if (!revealed)
    {
      trackAnalyticsEvent({ type: 'contact_click', destination: 'phone' })
    }
    setRevealed((current) => !current)
  }

  return (
    <div ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        aria-label={
          revealed
            ? SOCIAL_LINKS_CONTENT.hidePhoneLabel
            : SOCIAL_LINKS_CONTENT.showPhoneLabel
        }
        aria-expanded={revealed}
        className={`${ICON_LINK_CLASSES} ${TOUCH_TARGET_CLASSES}`}
      >
        <PhoneIcon className={iconClass} />
      </button>
      {revealed && <RevealedPhoneLink />}
    </div>
  )
}

// only mounts once the user clicks reveal; keeps the digits out of the static JSX
// top-full hangs it below the whole nav so it clears a wrapped icon row; left
// stays auto to keep its static x & ml-3 (half an icon) centers it on the phone
function RevealedPhoneLink()
{
  const formatted = '+1 (724) 777-7186'
  // the dialed number is the displayed one w/o its punctuation
  const digits = formatted.replace(/[^+\d]/g, '')
  // the min height is px since the home fit scales rem below a 24px target
  return (
    <a
      href={`tel:${digits}`}
      className="absolute top-full z-20 ml-3 mt-2 flex min-h-[24px] -translate-x-1/2 items-center whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-xs text-[var(--white)] shadow-md transition hover:text-[var(--accent)]"
    >
      {formatted}
    </a>
  )
}

// social media links w/ icons
// relative z-10 lifts the nav over DecorativeWave: the entrance animation's
// leftover transform would otherwise trap the phone popup's z-index under it
export function SocialLinks()
{
  return (
    <nav
      aria-label={SOCIAL_LINKS_CONTENT.ariaLabel}
      className="animate-slide-in-left relative z-10 flex flex-wrap gap-4 opacity-0"
      style={{ animationDelay: ANIMATION_DELAYS.socialLinks }}
    >
      {SOCIAL_LINKS.map((link: SocialLink) =>
      {
        if (link.icon === 'phone')
        {
          return <PhoneRevealButton key={link.icon} />
        }

        const Icon = SOCIAL_ICON_MAP[link.icon]
        return (
          <IconLink
            key={link.icon}
            href={link.url}
            label={link.label}
            openInNewTab={link.openInNewTab}
            onClick={() =>
              trackAnalyticsEvent({
                type: 'contact_click',
                destination: link.icon,
              })
            }
            className={`${TOUCH_TARGET_CLASSES} text-[var(--muted)] transition hover:text-[var(--accent)]`}
          >
            <Icon />
          </IconLink>
        )
      })}
    </nav>
  )
}
