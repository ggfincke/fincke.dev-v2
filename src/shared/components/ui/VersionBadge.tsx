// src/shared/components/ui/VersionBadge.tsx
// project version shown beside its dates

// props for version badge
interface VersionBadgeProps
{
  version: string
}

// version the build resolved, else the authored one
export function VersionBadge({ version }: VersionBadgeProps)
{
  return (
    <span className="font-semibold text-base text-[var(--accent)] not-italic">
      {version} •{' '}
    </span>
  )
}
