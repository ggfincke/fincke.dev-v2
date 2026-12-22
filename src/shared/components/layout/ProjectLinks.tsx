// src/shared/components/layout/ProjectLinks.tsx
// a project's repository, live & extra links, each tracked when clicked

import type { ComponentType } from 'react'

import type { ProjectLinkDestination } from '~/shared/analytics/events'
import { trackAnalyticsEvent } from '~/shared/analytics/track-event'
import { ActionLink } from '~/shared/components/ui/ActionLink'
import { ExternalLink } from '~/shared/components/ui/ExternalLink'
import { ExternalLinkIcon, GitHubIcon } from '~/shared/components/ui/icons'
import { SITE_ORIGIN } from '~/shared/routing/publicRoutes'
import type { Project } from '~/shared/types'
import { cn, getButtonClasses } from '~/shared/utils/classNames'
import { getProjectLiveLabel } from '~/shared/utils/projectLinks'

// button: every link, for the open project
// text: repo & live as plain action links, for a card among other cards
// print: every link w/ its address spelled out
type ProjectLinksVariant = 'button' | 'text' | 'print'

interface ResolvedLink
{
  href: string
  label: string
  Icon: ComponentType<{ size?: number }>
  destination: ProjectLinkDestination
}

// flatten the repo, live & extra urls into a single ordered list
function getLinks({
  repoUrl,
  liveUrl,
  additionalLinks = [],
}: Project): ResolvedLink[]
{
  const links: ResolvedLink[] = []

  if (repoUrl)
  {
    links.push({
      href: repoUrl,
      label: 'Repository',
      Icon: GitHubIcon,
      destination: 'repo',
    })
  }

  if (liveUrl)
  {
    links.push({
      href: liveUrl,
      label: getProjectLiveLabel(liveUrl),
      Icon: ExternalLinkIcon,
      destination: 'live',
    })
  }

  for (const { url, label } of additionalLinks)
  {
    links.push({
      href: url,
      label,
      Icon: ExternalLinkIcon,
      destination: 'extra',
    })
  }

  return links
}

// full address w/o the scheme; report pdfs are authored as site paths
function getPrintedAddress(href: string): string
{
  return new URL(href, SITE_ORIGIN).href.replace(/^https?:\/\/|\/$/g, '')
}

interface ProjectLinkProps
{
  project: Project
  link: ResolvedLink
  variant: ProjectLinksVariant
}

function ProjectLink({
  project,
  link: { href, label, Icon, destination },
  variant,
}: ProjectLinkProps)
{
  const onClick = () =>
    trackAnalyticsEvent({
      type: 'project_click',
      projectId: project.id,
      destination,
    })

  if (variant === 'button')
  {
    return (
      <ExternalLink
        href={href}
        onClick={onClick}
        className={cn(
          getButtonClasses(destination === 'live' ? 'primary' : 'secondary'),
          'border border-[var(--border)]'
        )}
      >
        <Icon size={14} /> {label}
      </ExternalLink>
    )
  }

  if (variant === 'print')
  {
    return (
      <ExternalLink href={href} onClick={onClick} className="wrap-anywhere">
        {label}: {getPrintedAddress(href)}
      </ExternalLink>
    )
  }

  return (
    <ActionLink
      href={href}
      openInNewTab
      onClick={onClick}
      icon={<Icon size={14} />}
      iconPosition="start"
      className="min-h-7 gap-1.5"
    >
      {label}
      <span className="sr-only"> for {project.title}</span>
    </ActionLink>
  )
}

// props for project links
interface ProjectLinksProps
{
  project: Project
  variant: ProjectLinksVariant
  className?: string
}

export function ProjectLinks({
  project,
  variant,
  className,
}: ProjectLinksProps)
{
  const links = getLinks(project).filter(
    ({ destination }) => variant !== 'text' || destination !== 'extra'
  )

  if (links.length === 0)
  {
    return null
  }

  return (
    <div
      className={cn(
        'flex flex-wrap',
        variant === 'button' ? 'gap-2' : 'gap-x-5',
        className
      )}
    >
      {links.map((link) => (
        <ProjectLink
          key={link.href}
          project={project}
          link={link}
          variant={variant}
        />
      ))}
    </div>
  )
}
