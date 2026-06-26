import { useEffect, useRef } from 'react'

type UseAutoplayVideoOptions = {
  /** Fires once when playback finishes — natural end or `endAt` trim */
  onEnded?: () => void
  /** Optional trim point in seconds; pauses exactly here instead of file end */
  endAt?: number
}

/** Ensures muted hero videos start once, play through, and freeze on the last frame. */
export function useAutoplayVideo(options: UseAutoplayVideoOptions = {}) {
  const { onEnded, endAt } = options
  const ref = useRef<HTMLVideoElement>(null)
  const startedRef = useRef(false)
  const finishedRef = useRef(false)
  const onEndedRef = useRef(onEnded)
  onEndedRef.current = onEnded

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const finish = () => {
      if (finishedRef.current) return
      finishedRef.current = true
      video.pause()
      onEndedRef.current?.()
    }

    const startPlayback = async () => {
      if (startedRef.current || finishedRef.current || video.ended) return
      try {
        await video.play()
        startedRef.current = true
      } catch {
        /* autoplay blocked */
      }
    }

    const onReady = () => {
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

    video.addEventListener('canplaythrough', onReady, { once: true })
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('ended', onNativeEnded, { once: true })

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      void startPlayback()
    }

    const onVisibility = () => {
      if (
        document.visibilityState === 'visible' &&
        startedRef.current &&
        !finishedRef.current &&
        !video.ended &&
        video.paused
      ) {
        void video.play().catch(() => {})
      }
    }

    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      video.removeEventListener('canplaythrough', onReady)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('ended', onNativeEnded)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [endAt])

  return ref
}
