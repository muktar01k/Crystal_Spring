import { useEffect, useState } from 'react'

const SCROLL_RANGE = 140

export function useNavbarScroll() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / SCROLL_RANGE))
      setScrollProgress(progress)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return {
    scrollProgress,
    isScrolled: scrollProgress > 0.05,
  }
}
