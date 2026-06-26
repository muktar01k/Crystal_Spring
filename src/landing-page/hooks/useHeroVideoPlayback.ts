import { useEffect, useRef, useState, type RefObject } from 'react'
import { CRYSTAL_CLEAR_PRESET } from '../video/enhancementPresets'
import { createHeroVideoPipeline, type HeroVideoPipeline } from '../video/webgl/HeroVideoPipeline'
import type {
  HeroVideoEnhancementPreset,
  HeroVideoPlaybackOptions,
  HeroVideoPlaybackState,
} from '../video/heroVideo.types'

type VideoFrameRequestCallback = (now: DOMHighResTimeStamp, metadata: VideoFrameCallbackMetadata) => void

interface UseHeroVideoPlaybackResult {
  readonly videoRef: RefObject<HTMLVideoElement | null>
  readonly canvasRef: RefObject<HTMLCanvasElement | null>
  readonly renderMode: 'webgl' | 'fallback'
}

export function useHeroVideoPlayback(
  options: HeroVideoPlaybackOptions = {},
): UseHeroVideoPlaybackResult {
  const {
    endAt,
    onEnded,
    onStateChange,
    preset = CRYSTAL_CLEAR_PRESET,
  } = options

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pipelineRef = useRef<HeroVideoPipeline | null>(null)
  const [renderMode, setRenderMode] = useState<'webgl' | 'fallback'>('webgl')

  const startedRef = useRef(false)
  const finishedRef = useRef(false)
  const frameIdRef = useRef<number | null>(null)

  const onEndedRef = useRef(onEnded)
  const onStateChangeRef = useRef(onStateChange)
  const presetRef = useRef<HeroVideoEnhancementPreset>(preset)

  onEndedRef.current = onEnded
  onStateChangeRef.current = onStateChange
  presetRef.current = preset

  const setState = (state: HeroVideoPlaybackState) => {
    onStateChangeRef.current?.(state)
  }

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    let pipeline: HeroVideoPipeline | null = null

    try {
      pipeline = createHeroVideoPipeline(canvas)
      pipelineRef.current = pipeline
      setRenderMode(pipeline ? 'webgl' : 'fallback')
    } catch {
      pipelineRef.current = null
      setRenderMode('fallback')
    }

    const finish = () => {
      if (finishedRef.current) return
      finishedRef.current = true
      video.pause()

      if (frameIdRef.current !== null && 'cancelVideoFrameCallback' in video) {
        video.cancelVideoFrameCallback(frameIdRef.current)
        frameIdRef.current = null
      }

      if (pipeline && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        pipeline.render(video, presetRef.current)
      }

      setState('frozen')
      onEndedRef.current?.()
    }

    const renderFrame: VideoFrameRequestCallback = () => {
      if (finishedRef.current || video.paused || video.ended) return

      if (pipeline) {
        pipeline.render(video, presetRef.current)
      }

      if ('requestVideoFrameCallback' in video && !finishedRef.current) {
        frameIdRef.current = video.requestVideoFrameCallback(renderFrame)
      }
    }

    const scheduleRender = () => {
      if (finishedRef.current) return

      if ('requestVideoFrameCallback' in video) {
        frameIdRef.current = video.requestVideoFrameCallback(renderFrame)
      } else if (pipeline) {
        pipeline.render(video, presetRef.current)
      }
    }

    const startPlayback = async () => {
      if (startedRef.current || finishedRef.current || video.ended) return

      video.playbackRate = presetRef.current.playbackRate
      video.defaultPlaybackRate = presetRef.current.playbackRate

      try {
        await video.play()
        startedRef.current = true
        setState('playing')
        scheduleRender()
      } catch {
        setRenderMode('fallback')
        setState('error')
      }
    }

    const onLoadedMetadata = () => {
      if (pipeline) pipeline.resize(video)
    }

    const onCanPlayThrough = () => {
      setState('buffering')
      void startPlayback()
    }

    const onTimeUpdate = () => {
      if (endAt == null || finishedRef.current) return
      if (video.currentTime >= endAt) {
        video.currentTime = endAt
        finish()
      }
    }

    const onNativeEnded = () => {
      if (endAt != null) return
      finish()
    }

    const onVisibility = () => {
      if (
        document.visibilityState === 'visible' &&
        startedRef.current &&
        !finishedRef.current &&
        !video.ended &&
        video.paused
      ) {
        void video.play().then(scheduleRender).catch(() => {})
      }
    }

    const onResize = () => {
      if (pipeline && video.videoWidth > 0) {
        pipeline.resize(video)
        if (!finishedRef.current && !video.paused) {
          pipeline.render(video, presetRef.current)
        }
      }
    }

    window.addEventListener('resize', onResize, { passive: true })
    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('canplaythrough', onCanPlayThrough, { once: true })
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('ended', onNativeEnded, { once: true })
    document.addEventListener('visibilitychange', onVisibility)

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      void startPlayback()
    }

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('canplaythrough', onCanPlayThrough)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('ended', onNativeEnded)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)

      if (frameIdRef.current !== null && 'cancelVideoFrameCallback' in video) {
        video.cancelVideoFrameCallback(frameIdRef.current)
      }

      pipeline?.destroy()
      pipelineRef.current = null
    }
  }, [endAt])

  return {
    videoRef,
    canvasRef,
    renderMode,
  }
}
