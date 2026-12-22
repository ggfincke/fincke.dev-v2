// src/shared/components/projects/ProjectIdentity.tsx
// shared project title block for featured & archive surfaces

import type { Collaborator } from '~/shared/types'
import { ExternalLinkIcon } from '~/shared/components/ui/icons'
import { ProjectCollaborators } from '~/shared/components/projects/ProjectCollaborators'

// project identity display variants
type ProjectIdentityVariant = 'featured' | 'archive'

// props for shared project identity block
interface ProjectIdentityProps
{
  title: string
  collaborators?: readonly Collaborator[]
  variant: ProjectIdentityVariant
  hasExternalLink?: boolean
  titleClassName?: string
  collaboratorsClassName?: string
}

// shared project identity block w/ optional collaborator line
export function ProjectIdentity({
  title,
  collaborators,
  variant,
  hasExternalLink = false,
  titleClassName = '',
  collaboratorsClassName = '',
}: ProjectIdentityProps)
{
  return (
    <div>
      <h3 className={titleClassName}>
        {title}
        {variant === 'featured' && hasExternalLink && (
          <ExternalLinkIcon size={12} className="ml-1 inline-block" />
        )}
      </h3>

      {variant === 'archive' && collaborators && collaborators.length > 0 && (
        <ProjectCollaborators
          collaborators={collaborators}
          prefix="with "
          className={collaboratorsClassName}
        />
      )}
    </div>
  )
}
