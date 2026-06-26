export default function YogurtCup({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CrystalSpring berry swirl yogurt cup"
    >
      <defs>
        <linearGradient id="cupPurple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b39ddb" />
          <stop offset="50%" stopColor="#9575cd" />
          <stop offset="100%" stopColor="#7e57c2" />
        </linearGradient>
        <linearGradient id="yogurtSwirl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#f3e5f5" />
        </linearGradient>
      </defs>

      {/* Cup body */}
      <path
        d="M40 90 L50 290 Q55 305 70 305 H150 Q165 305 170 290 L180 90 Z"
        fill="url(#cupPurple)"
        stroke="#6a4c9a"
        strokeWidth="2"
      />

      {/* Rim */}
      <ellipse cx="110" cy="90" rx="72" ry="14" fill="#ce93d8" stroke="#6a4c9a" strokeWidth="1.5" />

      {/* Label band */}
      <rect x="52" y="155" width="116" height="90" rx="3" fill="#fff" opacity="0.95" />
      <rect x="52" y="155" width="116" height="24" rx="3" fill="#00487c" />
      <text x="110" y="171" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="700" fontFamily="Arial,sans-serif">
        CrystalSpring
      </text>
      <text x="110" y="198" textAnchor="middle" fill="#00487c" fontSize="9" fontWeight="800" fontFamily="Arial,sans-serif">
        FROZEN
      </text>
      <text x="110" y="212" textAnchor="middle" fill="#00487c" fontSize="9" fontWeight="800" fontFamily="Arial,sans-serif">
        YOGHURT
      </text>
      <text x="110" y="228" textAnchor="middle" fill="#7e57c2" fontSize="7" fontFamily="Arial,sans-serif">
        with Berry Swirl
      </text>

      {/* Green accent */}
      <rect x="58" y="234" width="50" height="12" rx="6" fill="#8cc63f" />
      <text x="83" y="243" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="600" fontFamily="Arial,sans-serif">
        Fruit &amp; Probiotics
      </text>

      {/* Yogurt swirl on top */}
      <ellipse cx="110" cy="82" rx="58" ry="18" fill="url(#yogurtSwirl)" />
      <path
        d="M70 78 Q90 55 110 72 Q130 88 150 68 Q160 60 155 80"
        stroke="#f8bbd0"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M80 76 Q100 62 120 78 Q140 92 148 74"
        stroke="#fff"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Berries on top */}
      <circle cx="88" cy="68" r="7" fill="#283593" />
      <circle cx="105" cy="62" r="8" fill="#c62828" />
      <circle cx="122" cy="66" r="6" fill="#ad1457" />
      <circle cx="135" cy="72" r="5" fill="#283593" />

      {/* Mini logo circle on cup */}
      <circle cx="110" cy="268" r="14" fill="#fff" opacity="0.9" />
      <circle cx="110" cy="268" r="10" fill="#00adef" opacity="0.3" />
      <text x="110" y="272" textAnchor="middle" fill="#00487c" fontSize="6" fontWeight="700" fontFamily="Arial,sans-serif">
        CS
      </text>
    </svg>
  )
}
