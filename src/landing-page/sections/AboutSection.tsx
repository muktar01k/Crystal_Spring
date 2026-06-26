import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const STATS_VIDEO = '/waterfall.mp4'

function StatsVideoBackground() {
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
    <div ref={containerRef} className="lp-stats-video-bg" aria-hidden>
      <video
        ref={videoRef}
        className="lp-stats-video"
        src={STATS_VIDEO}
        muted
        playsInline
        preload="none"
      />
      <div className="lp-stats-video-scrim" />
    </div>
  )
}

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const spring = useSpring(0, { stiffness: 60, damping: 18 })
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (inView) spring.set(value)
  }, [inView, spring, value])

  return (
    <div ref={ref} className="lp-stat">
      <motion.span className="lp-stat-value">{display}</motion.span>
      <span className="lp-stat-label">{label}</span>
    </div>
  )
}

export default function AboutSection() {
  return (
    <section id="about" className="lp-section lp-section--lower scroll-mt-24">
      <div className="lp-container">
        <SectionHeader
          eyebrow="About Us"
          title="Born From Nature. Crafted With Care."
          description="Crystal Spring brings together pure spring water and creamy yogurt — two everyday essentials made the right way."
        />

        <div className="lp-about-grid">
          <Reveal direction="left" className="lp-about-visual">
            <div className="lp-about-img-wrap">
              <img src="/river.jpg" alt="Crystal Spring natural water source" loading="lazy" />
            </div>
            <div className="lp-about-badge">
              <strong>15+</strong>
              Years of Quality
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15} className="lp-about-copy">
            <p>
              Founded with a simple belief — families deserve products that are honest,
              refreshing, and made with integrity. Crystal Spring sources water from protected
              springs and crafts yogurt from carefully selected ingredients.
            </p>
            <p>
              From our bottling facility to your table, every step is guided by strict quality
              standards, sustainable practices, and a passion for freshness you can taste in
              every sip and spoonful.
            </p>
            <div className="lp-about-pills">
              <span className="lp-pill">Family Owned</span>
              <span className="lp-pill">Lab Tested</span>
              <span className="lp-pill">Eco Conscious</span>
              <span className="lp-pill">Made in Nigeria</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function StatsSection() {
  return (
    <section className="lp-section lp-section--stats">
      <StatsVideoBackground />
      <div className="lp-container">
        <SectionHeader
          eyebrow="By The Numbers"
          title="Trusted Across Communities"
          description="A growing family of customers who choose Crystal Spring every day."
          light
        />
        <div className="lp-stats-grid">
          <AnimatedStat value={2} suffix="M+" label="Bottles Delivered Yearly" />
          <AnimatedStat value={50} suffix="+" label="Distribution Partners" />
          <AnimatedStat value={100} suffix="%" label="Quality Tested Batches" />
          <AnimatedStat value={15} suffix="+" label="Years of Excellence" />
        </div>
      </div>
    </section>
  )
}
