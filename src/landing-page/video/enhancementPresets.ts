import type { HeroVideoEnhancementPreset } from './heroVideo.types'

/**
 * Premium clarity preset — smooth denoise, gentle unsharp, natural color.
 * Tuned for bottled-water / food-brand hero footage.
 */
export const CRYSTAL_CLEAR_PRESET: HeroVideoEnhancementPreset = {
  id: 'crystal-clear',
  clarity: 0.42,
  smoothness: 0.38,
  saturation: 1.1,
  contrast: 1.05,
  brightness: 0.97,
  playbackRate: 1,
} as const

export const HERO_VIDEO_PRESETS = {
  'crystal-clear': CRYSTAL_CLEAR_PRESET,
} as const satisfies Record<string, HeroVideoEnhancementPreset>
