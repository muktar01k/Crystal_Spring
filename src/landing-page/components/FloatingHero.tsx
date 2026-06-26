import { useInView } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Floating, { type FloatPreset } from './Floating'
import './FloatingHero.css'

const PRODUCT_IMAGE = '/YogurtandWater.png'
const MOBILE_HERO_VIDEO = '/ice2%20(online-video-cutter.com).mp4'
const MOBILE_QUERY = '(max-width: 768px)'

type FloatItem = {
  id: string
  src: string
  top: string
  left: string
  size: string
  rotate: number
  opacity: number
  depth: number
  preset: FloatPreset
  duration: number
  delay: number
  distance: number
  drift?: number
  tilt?: number
  scale?: number
}

const berrySources = [
  '/Strawberry.png',
  '/halfstrawberry.png',
  '/Straw.png',
  '/starww.png',
  '/berry.png',
  '/blackberry.png',
  '/blueberry.png',
  '/Grape.png',
  '/halfgrape.png',
]

const presets: FloatPreset[] = [
  'sway',
  'drift',
  'wave',
  'drift-reverse',
  'sway',
  'drift',
]

/* Fruits spread across the full hero — all sides */
const fruitLayout: Omit<
  FloatItem,
  'id' | 'src' | 'preset' | 'duration' | 'delay' | 'distance'
>[] = [
  { top: '2%', left: '4%', size: 'clamp(48px, 6vw, 80px)', rotate: -12, opacity: 0.9, depth: 2 },
  { top: '1%', left: '28%', size: 'clamp(40px, 5vw, 68px)', rotate: 14, opacity: 0.82, depth: 3 },
  { top: '3%', left: '52%', size: 'clamp(44px, 5.5vw, 72px)', rotate: -8, opacity: 0.85, depth: 2 },
  { top: '0%', left: '76%', size: 'clamp(52px, 6.5vw, 88px)', rotate: 10, opacity: 0.92, depth: 1 },
  { top: '2%', left: '92%', size: 'clamp(38px, 5vw, 62px)', rotate: -16, opacity: 0.84, depth: 3 },
  { top: '12%', left: '-2%', size: 'clamp(42px, 5.5vw, 70px)', rotate: 8, opacity: 0.86, depth: 2 },
  { top: '10%', left: '18%', size: 'clamp(36px, 4.5vw, 58px)', rotate: -10, opacity: 0.78, depth: 4 },
  { top: '14%', left: '88%', size: 'clamp(46px, 5.8vw, 76px)', rotate: 18, opacity: 0.88, depth: 2 },
  { top: '22%', left: '6%', size: 'clamp(50px, 6vw, 82px)', rotate: -14, opacity: 0.9, depth: 1 },
  { top: '20%', left: '42%', size: 'clamp(34px, 4vw, 54px)', rotate: 6, opacity: 0.72, depth: 5 },
  { top: '18%', left: '68%', size: 'clamp(58px, 7vw, 94px)', rotate: -6, opacity: 0.91, depth: 1 },
  { top: '24%', left: '94%', size: 'clamp(40px, 5vw, 64px)', rotate: 12, opacity: 0.8, depth: 3 },
  { top: '34%', left: '2%', size: 'clamp(44px, 5.5vw, 74px)', rotate: -8, opacity: 0.84, depth: 2 },
  { top: '32%', left: '30%', size: 'clamp(32px, 4vw, 50px)', rotate: 16, opacity: 0.7, depth: 5 },
  { top: '36%', left: '58%', size: 'clamp(48px, 6vw, 78px)', rotate: -12, opacity: 0.86, depth: 2 },
  { top: '30%', left: '82%', size: 'clamp(54px, 6.5vw, 86px)', rotate: 9, opacity: 0.89, depth: 1 },
  { top: '46%', left: '-1%', size: 'clamp(38px, 4.8vw, 60px)', rotate: 10, opacity: 0.76, depth: 4 },
  { top: '44%', left: '22%', size: 'clamp(42px, 5vw, 66px)', rotate: -18, opacity: 0.82, depth: 3 },
  { top: '48%', left: '72%', size: 'clamp(46px, 5.5vw, 72px)', rotate: 7, opacity: 0.85, depth: 2 },
  { top: '42%', left: '90%', size: 'clamp(52px, 6vw, 80px)', rotate: -10, opacity: 0.9, depth: 1 },
  { top: '58%', left: '8%', size: 'clamp(50px, 6vw, 82px)', rotate: -6, opacity: 0.88, depth: 2 },
  { top: '56%', left: '38%', size: 'clamp(36px, 4.5vw, 56px)', rotate: 14, opacity: 0.74, depth: 4 },
  { top: '54%', left: '64%', size: 'clamp(44px, 5.5vw, 70px)', rotate: -14, opacity: 0.83, depth: 3 },
  { top: '52%', left: '86%', size: 'clamp(56px, 6.8vw, 90px)', rotate: 11, opacity: 0.91, depth: 1 },
  { top: '68%', left: '0%', size: 'clamp(48px, 6vw, 78px)', rotate: 8, opacity: 0.87, depth: 2 },
  { top: '66%', left: '26%', size: 'clamp(40px, 5vw, 64px)', rotate: -12, opacity: 0.8, depth: 3 },
  { top: '70%', left: '50%', size: 'clamp(34px, 4vw, 52px)', rotate: 20, opacity: 0.72, depth: 5 },
  { top: '64%', left: '78%', size: 'clamp(60px, 7vw, 96px)', rotate: -8, opacity: 0.93, depth: 1 },
  { top: '62%', left: '94%', size: 'clamp(42px, 5vw, 66px)', rotate: 15, opacity: 0.84, depth: 2 },
  { top: '78%', left: '4%', size: 'clamp(52px, 6.5vw, 84px)', rotate: -10, opacity: 0.9, depth: 1 },
  { top: '82%', left: '32%', size: 'clamp(44px, 5.5vw, 72px)', rotate: 6, opacity: 0.82, depth: 3 },
  { top: '76%', left: '56%', size: 'clamp(38px, 4.8vw, 60px)', rotate: -16, opacity: 0.78, depth: 4 },
  { top: '80%', left: '82%', size: 'clamp(54px, 6.5vw, 86px)', rotate: 12, opacity: 0.88, depth: 2 },
  { top: '90%', left: '12%', size: 'clamp(46px, 5.5vw, 74px)', rotate: -8, opacity: 0.86, depth: 2 },
  { top: '92%', left: '44%', size: 'clamp(50px, 6vw, 80px)', rotate: 10, opacity: 0.89, depth: 1 },
  { top: '88%', left: '68%', size: 'clamp(42px, 5vw, 68px)', rotate: -14, opacity: 0.83, depth: 3 },
  { top: '94%', left: '88%', size: 'clamp(48px, 6vw, 76px)', rotate: 8, opacity: 0.87, depth: 2 },
]

const durations = [5.8, 7.2, 4.6, 8.4, 6.1, 5.4, 7.8, 4.9, 6.6, 8.1, 5.2, 7.5]
const distances = [12, 18, 9, 22, 14, 16, 11, 20, 13, 17, 10, 19]
const delays = [0, 0.8, 1.6, 2.4, 0.5, 1.2, 2.0, 0.3, 1.9, 2.8, 0.7, 1.4]

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY)
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches)
    setIsMobile(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return isMobile
}

const floatItems: FloatItem[] = fruitLayout.map((item, index) => ({
  ...item,
  id: `float-${index}`,
  src: berrySources[index % berrySources.length],
  preset: presets[index % presets.length],
  duration: durations[index % durations.length],
  delay: delays[index % delays.length],
  distance: distances[index % distances.length],
  drift: 4 + (index % 6) * 2,
  tilt: 3 + (index % 4),
  scale: 1.02 + (index % 3) * 0.02,
}))

function FloatAsset({ item }: { item: FloatItem }) {
  const blurPx = item.depth * 0.45
  const style: CSSProperties = {
    top: item.top,
    left: item.left,
    width: item.size,
    opacity: item.opacity,
    zIndex: 4 + (5 - item.depth),
    filter: `blur(${blurPx}px)`,
  }

  return (
    <div className="floating-hero-item" style={style}>
      <Floating
        preset={item.preset}
        duration={item.duration}
        delay={item.delay}
        distance={item.distance}
        drift={item.drift}
        tilt={item.tilt}
        scale={item.scale}
        rotate={item.rotate}
      >
        <img
          src={item.src}
          alt=""
          aria-hidden
          draggable={false}
          className="floating-hero-img"
        />
      </Floating>
    </div>
  )
}

function HeroMobileVideo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const hasStartedRef = useRef(false)
  const inView = useInView(containerRef, { once: true, amount: 0.3 })

  useEffect(() => {
    const video = videoRef.current
    if (!inView || !video || hasStartedRef.current) return

    const startPlayback = async () => {
      if (hasStartedRef.current) return
      try {
        video.muted = true
        video.currentTime = 0
        await video.play()
        hasStartedRef.current = true
      } catch {
        /* autoplay blocked */
      }
    }

    const onEnded = () => {
      video.pause()
    }

    video.addEventListener('ended', onEnded)

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      void startPlayback()
    } else {
      const onCanPlay = () => {
        void startPlayback()
      }
      video.addEventListener('canplay', onCanPlay, { once: true })
      video.load()

      return () => {
        video.removeEventListener('canplay', onCanPlay)
        video.removeEventListener('ended', onEnded)
      }
    }

    return () => {
      video.removeEventListener('ended', onEnded)
    }
  }, [inView])

  return (
    <div ref={containerRef} className="hero-mobile-video-layer" aria-hidden>
      <video
        ref={videoRef}
        className="hero-mobile-video"
        src={MOBILE_HERO_VIDEO}
        muted
        playsInline
        preload="none"
      />
    </div>
  )
}

function HeroProduct() {
  return (
    <div className="hero-product-panel">
      <div className="hero-product-glow" aria-hidden />
      <img
        src={PRODUCT_IMAGE}
        alt="Crystal Spring yogurt and water bottle"
        draggable={false}
        className="hero-product-img"
      />
    </div>
  )
}

export default function FloatingHero() {
  const isMobile = useIsMobile()

  return (
    <section className="premium-hero">
        <div className="premium-hero-bg" aria-hidden />

        {isMobile && <HeroMobileVideo />}

        <div className="floating-hero-field" aria-hidden>
          {floatItems.map((item) => (
            <FloatAsset key={item.id} item={item} />
          ))}
        </div>

        <div className="premium-hero-stage">
          <div className="premium-hero-content">
            <div className="premium-hero-copy">
              <p className="premium-hero-eyebrow hero-fade-in hero-fade-in--1">
                Crystal Spring
              </p>

              <h1 className="premium-hero-headline hero-fade-in hero-fade-in--2">
                <span className="premium-hero-line">
                  <span className="premium-hero-accent">Refresh</span> Your Day.
                </span>
                <span className="premium-hero-line">
                  <span className="premium-hero-accent">Pure</span> Water.
                </span>
                <span className="premium-hero-line">Creamy Yogurt.</span>
                <span className="premium-hero-line">
                  <span className="premium-hero-accent">Naturally</span> Better.
                </span>
              </h1>

              <p className="premium-hero-body hero-fade-in hero-fade-in--3">
                Pure drinking water and creamy yogurt made with carefully selected
                ingredients, delivering freshness and quality your family can enjoy
                every day.
              </p>

              <div className="premium-hero-actions hero-fade-in hero-fade-in--4">
                <a href="#products" className="premium-hero-cta premium-hero-cta--primary">
                  Explore Products
                </a>
                <a href="#about" className="premium-hero-cta premium-hero-cta--secondary">
                  Learn More
                </a>
              </div>
            </div>
          </div>

          {isMobile && (
            <div className="hero-product-mobile">
              <div className="hero-product-mobile-glow" aria-hidden />
              <img
                src={PRODUCT_IMAGE}
                alt="Crystal Spring yogurt and water bottle"
                draggable={false}
                className="hero-product-mobile-img"
              />
            </div>
          )}

          {!isMobile && <HeroProduct />}
        </div>
      </section>
  )
}
