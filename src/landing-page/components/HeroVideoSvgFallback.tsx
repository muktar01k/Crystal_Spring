/** SVG filter fallback when WebGL enhancement is unavailable */
export function HeroVideoSvgFallback() {
  return (
    <svg className="hero-video-filters" aria-hidden>
      <defs>
        <filter id="hero-crystal-fallback" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.35" result="smooth" />
          <feComposite in="SourceGraphic" in2="smooth" operator="arithmetic" k1="0" k2="1.15" k3="-0.15" k4="0" result="clarity" />
          <feColorMatrix
            in="clarity"
            type="matrix"
            values="
              1.06 0    0    0 0
              0    1.1  0    0 0
              0    0    1.1  0 0
              0    0    0    1 0"
          />
        </filter>
      </defs>
    </svg>
  )
}
