// src/shared/components/ui/VersionBadge.tsx
// project version shown beside its dates

// props for version badge
interface VersionBadgeProps
{
  version: string
}

// newest release tag the build found, else the authored version
export function VersionBadge({ version }: VersionBadgeProps)
{
  return (
    <span className="font-semibold text-base text-[var(--accent)] not-italic">
      {version} •{' '}
    </span>
  )
}
