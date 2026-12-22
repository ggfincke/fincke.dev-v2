// src/shared/utils/animationConfig.ts
// shared entrance delays & motion classes for the home page

// per-section animation delay values
export const ANIMATION_DELAYS = {
  hero: '0.1s',
  about: '0.3s',
  socialLinks: '0.7s',
  education: { base: 0.5, step: 0.05 },
  writing: { base: 0.6, step: 0.05 },
  jobHistory: { base: 0.4, step: 0.1 },
  featuredProjects: { base: 0.6, step: 0.1 },
} as const

// shared motion utility classes
export const MOTION_CLASSES = {
  emphasizedFilter:
    'transition-[filter] duration-300 ease-emphasized-out motion-reduce:transition-none',
} as const

// className + style pair for a staggered slide-in entrance
export function getStaggerProps(
  base: number,
  step: number,
  index: number
): { className: string; style: { animationDelay: string } }
{
  return {
    className: 'animate-slide-in-up opacity-0',
    style: { animationDelay: `${(base + index * step).toFixed(2)}s` },
  }
}
