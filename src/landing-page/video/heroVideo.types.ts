/** Blend modes supported by the hero background video layer */
export type HeroVideoBlendMode = 'normal' | 'screen' | 'multiply' | 'lighten'

/** Visual enhancement preset identifiers */
export type HeroVideoPresetId = 'crystal-clear'

/** Tunable post-processing parameters for the WebGL pipeline */
export interface HeroVideoEnhancementPreset {
  readonly id: HeroVideoPresetId
  /** Unsharp-mask strength — lifts edge clarity without harsh halos */
  readonly clarity: number
  /** Subtle spatial smoothing to reduce compression noise */
  readonly smoothness: number
  /** Color saturation multiplier */
  readonly saturation: number
  /** Contrast multiplier */
  readonly contrast: number
  /** Brightness multiplier */
  readonly brightness: number
  /** Playback rate — always 1 for smooth real-time motion */
  readonly playbackRate: number
}

export type HeroVideoPlaybackState = 'idle' | 'buffering' | 'playing' | 'frozen' | 'error'

export interface HeroVideoPlaybackOptions {
  readonly endAt?: number
  readonly onEnded?: () => void
  readonly onStateChange?: (state: HeroVideoPlaybackState) => void
  readonly preset?: HeroVideoEnhancementPreset
}

export interface HeroVideoPipelineMetrics {
  readonly width: number
  readonly height: number
  readonly dpr: number
}

export interface HeroVideoProps {
  readonly src: string
  readonly className?: string
  readonly canvasClassName?: string
  readonly blendMode?: HeroVideoBlendMode
  readonly loop?: boolean
  readonly endAt?: number
  readonly onEnded?: () => void
  readonly preset?: HeroVideoEnhancementPreset
}
