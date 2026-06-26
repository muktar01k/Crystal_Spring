import type { CSSProperties } from 'react'
import { CRYSTAL_CLEAR_PRESET } from '../video/enhancementPresets'
import type { HeroVideoBlendMode, HeroVideoEnhancementPreset } from '../video/heroVideo.types'
import { useHeroVideoPlayback } from '../hooks/useHeroVideoPlayback'
import { HeroVideoSvgFallback } from './HeroVideoSvgFallback'

type HeroBackgroundVideoProps = {
  src: string
  className?: string
  blendMode?: HeroVideoBlendMode
  loop?: boolean
  style?: CSSProperties
  onEnded?: () => void
  endAt?: number
  preset?: HeroVideoEnhancementPreset
}

export default function HeroBackgroundVideo({
  src,
  className = '',
  blendMode = 'normal',
  loop = false,
  style,
  onEnded,
  endAt,
  preset = CRYSTAL_CLEAR_PRESET,
}: HeroBackgroundVideoProps) {
  const { videoRef, canvasRef, renderMode } = useHeroVideoPlayback({
    endAt,
    onEnded,
    preset,
  })

  const useWebGL = renderMode === 'webgl'

  return (
    <div className="hero-video-stage" style={style}>
      {!useWebGL && <HeroVideoSvgFallback />}

      <video
        ref={videoRef}
        className={[
          'hero-video-source',
          `hero-bg-video hero-bg-video--${blendMode}`,
          useWebGL ? 'hero-video-source--hidden' : 'hero-video-source--visible',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        autoPlay
        muted
        loop={loop}
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden
      >
        <source src={src} type="video/mp4" />
      </video>

      <canvas
        ref={canvasRef}
        className={[
          'hero-video-canvas',
          `hero-bg-video hero-bg-video--${blendMode}`,
          useWebGL ? 'hero-video-canvas--visible' : 'hero-video-canvas--hidden',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden
      />
    </div>
  )
}
