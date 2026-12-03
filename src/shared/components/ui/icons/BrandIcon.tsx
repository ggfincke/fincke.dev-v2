// src/shared/components/ui/icons/BrandIcon.tsx
// internal shared brand icon renderer for filled-path SVG glyphs

// props for brand icon
interface BrandIconProps
{
  size?: number
  className?: string
}

// build a filled-path SVG icon (24x24 viewBox) from one glyph's path data
export function createBrandIcon(path: string)
{
  return function BrandIcon({ size = 24, className }: BrandIconProps)
  {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={className}
      >
        <path d={path} />
      </svg>
    )
  }
}
