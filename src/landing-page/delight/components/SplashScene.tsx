export default function SplashScene() {
  return (
    <svg
      viewBox="0 0 800 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-x-0 bottom-0 w-full"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="milkPool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#e3f2fd" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="waterPool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#81d4fa" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#4fc3f7" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Large water splash arcs */}
      <path
        d="M120 200 Q200 80 320 120 Q440 160 500 60 Q560 20 640 100 Q720 180 800 140 L800 280 L0 280 Z"
        fill="#b3e5fc"
        opacity="0.45"
      />
      <path
        d="M0 180 Q100 100 200 140 Q300 180 400 100 Q500 40 600 120 Q700 200 800 160 L800 280 L0 280 Z"
        fill="#e1f5fe"
        opacity="0.55"
      />

      {/* Milk / yogurt pool */}
      <ellipse cx="280" cy="240" rx="200" ry="45" fill="url(#milkPool)" />
      <ellipse cx="520" cy="245" rx="180" ry="40" fill="url(#waterPool)" />

      {/* Splash droplets */}
      <circle cx="180" cy="130" r="6" fill="#b3e5fc" opacity="0.6" />
      <circle cx="220" cy="100" r="4" fill="#e1f5fe" opacity="0.7" />
      <circle cx="580" cy="90" r="8" fill="#81d4fa" opacity="0.5" />
      <circle cx="620" cy="120" r="5" fill="#b3e5fc" opacity="0.6" />
      <circle cx="400" cy="70" r="10" fill="#fff" opacity="0.4" />

      {/* Crown splashes */}
      <path
        d="M350 160 L360 100 L370 150 L385 90 L395 155 L410 85 L420 160"
        stroke="#fff"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M500 170 L510 110 L525 155 L540 95 L550 150 L565 100 L575 165"
        stroke="#b3e5fc"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  )
}
