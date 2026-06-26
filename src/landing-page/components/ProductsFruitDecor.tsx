import Floating, { type FloatPreset } from '../components/Floating'

type DecorItem = {
  src: string
  top: string
  left: string
  size: number
  preset: FloatPreset
  delay: number
  rotate: number
  spinSec: number
  opacity: number
}

const decorItems: DecorItem[] = [
  { src: '/Strawberry.png', top: '4%', left: '3%', size: 56, preset: 'drift', delay: 0, rotate: -12, spinSec: 14, opacity: 0.72 },
  { src: '/iceblock.png', top: '6%', left: '22%', size: 48, preset: 'sway', delay: 0.5, rotate: 8, spinSec: 18, opacity: 0.65 },
  { src: '/blueberry.png', top: '2%', left: '48%', size: 42, preset: 'wave', delay: 1, rotate: 15, spinSec: 12, opacity: 0.7 },
  { src: '/icecube.png', top: '8%', left: '72%', size: 44, preset: 'drift-reverse', delay: 0.3, rotate: -6, spinSec: 16, opacity: 0.68 },
  { src: '/Grape.png', top: '5%', left: '91%', size: 50, preset: 'drift', delay: 1.2, rotate: 10, spinSec: 20, opacity: 0.74 },
  { src: '/berry.png', top: '18%', left: '8%', size: 40, preset: 'sway', delay: 0.8, rotate: -18, spinSec: 15, opacity: 0.66 },
  { src: '/iceblock.png', top: '22%', left: '35%', size: 52, preset: 'drift-reverse', delay: 0.2, rotate: 4, spinSec: 22, opacity: 0.6 },
  { src: '/halfstrawberry.png', top: '16%', left: '58%', size: 46, preset: 'drift', delay: 1.5, rotate: -10, spinSec: 13, opacity: 0.7 },
  { src: '/blackberry.png', top: '20%', left: '84%', size: 38, preset: 'wave', delay: 0.6, rotate: 12, spinSec: 17, opacity: 0.68 },
  { src: '/icecube.png', top: '32%', left: '2%', size: 44, preset: 'sway', delay: 1.1, rotate: -8, spinSec: 19, opacity: 0.62 },
  { src: '/Straw.png', top: '36%', left: '18%', size: 42, preset: 'drift', delay: 0.4, rotate: 6, spinSec: 14, opacity: 0.7 },
  { src: '/halfgrape.png', top: '30%', left: '42%', size: 48, preset: 'drift-reverse', delay: 1.8, rotate: -14, spinSec: 16, opacity: 0.66 },
  { src: '/iceblock.png', top: '34%', left: '66%', size: 54, preset: 'sway', delay: 0.9, rotate: 9, spinSec: 21, opacity: 0.64 },
  { src: '/starww.png', top: '28%', left: '88%', size: 40, preset: 'wave', delay: 1.3, rotate: -5, spinSec: 12, opacity: 0.72 },
  { src: '/blueberry.png', top: '48%', left: '6%', size: 44, preset: 'drift-reverse', delay: 0.7, rotate: 11, spinSec: 15, opacity: 0.68 },
  { src: '/Strawberry.png', top: '52%', left: '28%', size: 50, preset: 'drift', delay: 1.6, rotate: -16, spinSec: 18, opacity: 0.7 },
  { src: '/icecube.png', top: '46%', left: '52%', size: 46, preset: 'sway', delay: 0.1, rotate: 7, spinSec: 20, opacity: 0.63 },
  { src: '/berry.png', top: '50%', left: '76%', size: 42, preset: 'wave', delay: 1.4, rotate: -9, spinSec: 13, opacity: 0.69 },
  { src: '/iceblock.png', top: '44%', left: '94%', size: 48, preset: 'drift', delay: 0.5, rotate: 13, spinSec: 17, opacity: 0.61 },
  { src: '/Grape.png', top: '64%', left: '4%', size: 52, preset: 'sway', delay: 1.0, rotate: -11, spinSec: 19, opacity: 0.71 },
  { src: '/blackberry.png', top: '68%', left: '24%', size: 40, preset: 'drift-reverse', delay: 0.3, rotate: 5, spinSec: 14, opacity: 0.67 },
  { src: '/icecube.png', top: '62%', left: '46%', size: 50, preset: 'drift', delay: 1.7, rotate: -7, spinSec: 16, opacity: 0.65 },
  { src: '/halfstrawberry.png', top: '66%', left: '68%', size: 44, preset: 'wave', delay: 0.8, rotate: 14, spinSec: 12, opacity: 0.73 },
  { src: '/iceblock.png', top: '60%', left: '86%', size: 56, preset: 'sway', delay: 1.2, rotate: -4, spinSec: 23, opacity: 0.6 },
  { src: '/berry.png', top: '78%', left: '10%', size: 46, preset: 'drift', delay: 0.6, rotate: 8, spinSec: 15, opacity: 0.7 },
  { src: '/Strawberry.png', top: '82%', left: '32%', size: 48, preset: 'drift-reverse', delay: 1.5, rotate: -12, spinSec: 17, opacity: 0.68 },
  { src: '/icecube.png', top: '76%', left: '54%', size: 42, preset: 'sway', delay: 0.2, rotate: 10, spinSec: 18, opacity: 0.64 },
  { src: '/blueberry.png', top: '80%', left: '74%', size: 38, preset: 'wave', delay: 1.1, rotate: -6, spinSec: 13, opacity: 0.71 },
  { src: '/iceblock.png', top: '74%', left: '92%', size: 52, preset: 'drift', delay: 0.9, rotate: 15, spinSec: 20, opacity: 0.62 },
  { src: '/halfgrape.png', top: '92%', left: '16%', size: 44, preset: 'drift-reverse', delay: 1.3, rotate: -9, spinSec: 14, opacity: 0.69 },
  { src: '/Grape.png', top: '88%', left: '44%', size: 50, preset: 'sway', delay: 0.4, rotate: 6, spinSec: 16, opacity: 0.72 },
  { src: '/icecube.png', top: '94%', left: '64%', size: 46, preset: 'drift', delay: 1.8, rotate: -13, spinSec: 19, opacity: 0.63 },
  { src: '/blackberry.png', top: '90%', left: '82%', size: 40, preset: 'wave', delay: 0.7, rotate: 11, spinSec: 12, opacity: 0.7 },
]

export default function ProductsFruitDecor() {
  return (
    <div className="lp-products-decor" aria-hidden>
      {decorItems.map((item, index) => (
        <div
          key={`${item.src}-${index}`}
          className="lp-products-decor-item"
          style={{
            top: item.top,
            left: item.left,
            width: item.size,
            opacity: item.opacity,
            ['--decor-spin-duration' as string]: `${item.spinSec}s`,
          }}
        >
          <Floating
            preset={item.preset}
            delay={item.delay}
            distance={14}
            drift={8}
            rotate={item.rotate}
            duration={6 + (index % 5)}
          >
            <div className="lp-products-decor-spin">
              <img src={item.src} alt="" draggable={false} />
            </div>
          </Floating>
        </div>
      ))}
    </div>
  )
}
