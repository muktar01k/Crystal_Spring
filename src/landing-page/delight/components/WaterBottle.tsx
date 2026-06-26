export default function WaterBottle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CrystalSpring table water bottle"
    >
      <defs>
        <linearGradient id="bottleGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e8f7fc" stopOpacity="0.4" />
          <stop offset="30%" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="70%" stopColor="#b3e5fc" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#81d4fa" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="waterInside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4fc3f7" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#00adef" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="capBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#58c1ef" />
          <stop offset="100%" stopColor="#008abe" />
        </linearGradient>
      </defs>

      {/* Cap */}
      <rect x="72" y="18" width="56" height="28" rx="6" fill="url(#capBlue)" />
      <rect x="78" y="10" width="44" height="14" rx="4" fill="#00688e" />

      {/* Neck */}
      <path d="M80 46h40v24c0 4-4 8-8 8H88c-4 0-8-4-8-8V46z" fill="url(#capBlue)" opacity="0.9" />

      {/* Bottle body */}
      <path
        d="M68 78h64c8 0 14 6 14 14v260c0 20-16 36-36 36H90c-20 0-36-16-36-36V92c0-8 6-14 14-14z"
        fill="url(#bottleGlass)"
        stroke="#90caf9"
        strokeWidth="2"
      />
      <path
        d="M76 120h48v220c0 14-10 26-24 26s-24-12-24-26V120z"
        fill="url(#waterInside)"
      />

      {/* Label */}
      <rect x="74" y="175" width="52" height="110" rx="4" fill="#fff" opacity="0.92" />
      <rect x="74" y="175" width="52" height="28" rx="4" fill="#00487c" />
      <text x="100" y="194" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" fontFamily="Arial,sans-serif">
        CrystalSpring
      </text>

      {/* Splash graphic on label */}
      <path
        d="M88 220c8-12 16-8 20 0s12 12 20 0"
        stroke="#00adef"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M96 235 Q100 245 104 235" fill="#58c1ef" opacity="0.6" />

      <text x="100" y="258" textAnchor="middle" fill="#00487c" fontSize="11" fontWeight="800" fontFamily="Arial,sans-serif">
        TABLE
      </text>
      <text x="100" y="272" textAnchor="middle" fill="#00487c" fontSize="11" fontWeight="800" fontFamily="Arial,sans-serif">
        WATER
      </text>
      <text x="100" y="286" textAnchor="middle" fill="#00adef" fontSize="7" fontFamily="Arial,sans-serif">
        500ml
      </text>

      {/* Highlights */}
      <path d="M78 100v260" stroke="#fff" strokeWidth="3" opacity="0.35" strokeLinecap="round" />
      <ellipse cx="118" cy="200" rx="4" ry="30" fill="#fff" opacity="0.15" />

      {/* Droplets */}
      <circle cx="130" cy="140" r="4" fill="#b3e5fc" opacity="0.7" />
      <circle cx="125" cy="155" r="2.5" fill="#e1f5fe" opacity="0.6" />
    </svg>
  )
}
