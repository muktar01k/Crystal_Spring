import type { CSSProperties, ReactNode } from 'react'

export type FloatPreset = 'drop' | 'sway' | 'pulse' | 'wave' | 'drift' | 'drift-reverse'

type FloatingProps = {
  children?: ReactNode
  className?: string
  preset?: FloatPreset
  distance?: number
  drift?: number
  duration?: number
  delay?: number
  rotate?: number
  tilt?: number
  scale?: number
  skew?: number
}

const presetDefaults: Record<
  FloatPreset,
  Pick<FloatingProps, 'distance' | 'drift' | 'duration' | 'tilt'>
> = {
  drop: { distance: 14, drift: 0, duration: 4.5, tilt: 0 },
  sway: { distance: 6, drift: 8, duration: 5.5, tilt: 4 },
  pulse: { distance: 0, drift: 0, duration: 3.5, tilt: 0 },
  wave: { distance: 5, drift: 3, duration: 5, tilt: 0 },
  drift: { distance: 20, drift: 10, duration: 8, tilt: 3 },
  'drift-reverse': { distance: 18, drift: 10, duration: 9, tilt: 3 },
}

const presetClass: Record<FloatPreset, string> = {
  drop: 'animate-float-drop',
  sway: 'animate-float-sway',
  pulse: 'animate-float-pulse',
  wave: 'animate-float-wave',
  drift: 'animate-float-drift',
  'drift-reverse': 'animate-float-drift-reverse',
}

export default function Floating({
  children,
  className = '',
  preset = 'drop',
  distance,
  drift,
  duration,
  delay = 0,
  rotate = 0,
  tilt,
  scale = 1.08,
  skew = 2,
}: FloatingProps) {
  const defaults = presetDefaults[preset]

  const style = {
    '--float-distance': `${distance ?? defaults.distance}px`,
    '--float-drift': `${drift ?? defaults.drift}px`,
    '--float-duration': `${duration ?? defaults.duration}s`,
    '--float-delay': `${delay}s`,
    '--float-rotate': `${rotate}deg`,
    '--float-tilt': `${tilt ?? defaults.tilt}deg`,
    '--float-scale': scale,
    '--float-skew': `${skew}deg`,
  } as CSSProperties

  return (
    <div className={`${presetClass[preset]} ${className}`.trim()} style={style}>
      {children}
    </div>
  )
}
