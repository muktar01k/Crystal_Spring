import Floating from './Floating'

const decorItems = [
  { src: '/Strawberry.png', top: '8%', left: '4%', size: 52, preset: 'sway' as const, delay: 0 },
  { src: '/blueberry.png', top: '18%', left: '88%', size: 40, preset: 'drift' as const, delay: 0.4 },
  { src: '/Grape.png', top: '72%', left: '6%', size: 46, preset: 'drift-reverse' as const, delay: 0.8 },
  { src: '/berry.png', top: '80%', left: '90%', size: 44, preset: 'wave' as const, delay: 1.2 },
]

export default function FruitDecor() {
  return (
    <div className="lp-fruit-decor" aria-hidden>
      {decorItems.map((item) => (
        <div
          key={item.src + item.top}
          className="lp-fruit-decor-item"
          style={{ top: item.top, left: item.left, width: item.size }}
        >
          <Floating preset={item.preset} delay={item.delay} distance={10}>
            <img src={item.src} alt="" draggable={false} />
          </Floating>
        </div>
      ))}
    </div>
  )
}
