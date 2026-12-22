// src/shared/utils/animationConfig.ts
// shared entrance delays & motion classes for the home & archive pages

// per-section animation delay values
export const ANIMATION_DELAYS = {
  hero: '0.1s',
  about: '0.3s',
  socialLinks: '0.7s',
  education: { base: 0.5, step: 0.05 },
  writing: { base: 0.6, step: 0.05 },
  jobHistory: { base: 0.4, step: 0.1 },
  featuredProjects: { base: 0.6, step: 0.1 },
  projectsArchive: {
    mobile: { base: 0.05, step: 0.03 },
    desktop: { base: 0.05, step: 0.025 },
    // cap so late rows in a long archive don't wait out the full linear ramp
    maxDelay: 0.5,
  },
} as const

// shared motion utility classes
export const MOTION_CLASSES = {
  emphasizedColors:
    'transition-colors duration-300 ease-emphasized-out motion-reduce:transition-none',
  emphasizedFilter:
    'transition-[filter] duration-300 ease-emphasized-out motion-reduce:transition-none',
  emphasizedGridRows:
    'transition-[grid-template-rows] duration-300 ease-emphasized-out motion-reduce:transition-none',
  emphasizedTransformShadow:
    'transition-[box-shadow,translate] duration-300 ease-emphasized-out motion-reduce:transition-none',
} as const

// compute staggered animation delay for list items, optionally clamped
const staggerDelay = (
  base: number,
  step: number,
  index: number,
  maxDelay?: number
): string =>
{
  const delay = base + index * step
  return `${(maxDelay === undefined ? delay : Math.min(delay, maxDelay)).toFixed(2)}s`
}

// className + style pair for a staggered slide-in entrance
export function getStaggerProps(
  base: number,
  step: number,
  index: number,
  maxDelay?: number
): { className: string; style: { animationDelay: string } }
{
  return {
    className: 'animate-slide-in-up opacity-0',
    style: { animationDelay: staggerDelay(base, step, index, maxDelay) },
  }
}
