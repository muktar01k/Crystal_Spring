import Floating, { type FloatPreset } from './Floating'

type DecorItem = {
  src: string
  top: string
  left: string
  size: number
  preset: FloatPreset
  delay: number
  rotate: number
  opacity: number
}

const fruitSources = [
  '/Strawberry.png',
  '/halfstrawberry.png',
  '/blueberry.png',
  '/Grape.png',
  '/halfgrape.png',
  '/berry.png',
  '/blackberry.png',
  '/starww.png',
  '/Straw.png',
  '/iceblock.png',
  '/icecube.png',
]

const presets: FloatPreset[] = ['sway', 'drift', 'wave', 'drift-reverse', 'sway', 'drift']

const decorItems: DecorItem[] = [
  { top: '1%', left: '5%', size: 50, preset: 'drift', delay: 0, rotate: -10, opacity: 0.7 },
  { top: '2%', left: '24%', size: 44, preset: 'sway', delay: 0.6, rotate: 12, opacity: 0.65 },
  { top: '0%', left: '46%', size: 48, preset: 'wave', delay: 1.1, rotate: -8, opacity: 0.68 },
  { top: '3%', left: '68%', size: 42, preset: 'drift-reverse', delay: 0.3, rotate: 6, opacity: 0.66 },
  { top: '1%', left: '90%', size: 52, preset: 'drift', delay: 1.4, rotate: -14, opacity: 0.72 },
  { top: '8%', left: '12%', size: 40, preset: 'sway', delay: 0.8, rotate: 9, opacity: 0.64 },
  { top: '10%', left: '38%', size: 46, preset: 'drift', delay: 1.7, rotate: -6, opacity: 0.69 },
  { top: '7%', left: '58%', size: 44, preset: 'wave', delay: 0.2, rotate: 15, opacity: 0.67 },
  { top: '9%', left: '80%', size: 50, preset: 'drift-reverse', delay: 1.0, rotate: -11, opacity: 0.71 },
  { top: '15%', left: '3%', size: 48, preset: 'drift', delay: 0.5, rotate: 7, opacity: 0.68 },
  { top: '17%', left: '30%', size: 42, preset: 'sway', delay: 1.3, rotate: -16, opacity: 0.63 },
  { top: '14%', left: '52%', size: 54, preset: 'drift-reverse', delay: 0.9, rotate: 10, opacity: 0.7 },
  { top: '16%', left: '74%', size: 40, preset: 'wave', delay: 1.6, rotate: -5, opacity: 0.66 },
  { top: '13%', left: '94%', size: 46, preset: 'drift', delay: 0.4, rotate: 13, opacity: 0.69 },
  { top: '22%', left: '8%', size: 44, preset: 'sway', delay: 1.2, rotate: -9, opacity: 0.67 },
  { top: '24%', left: '26%', size: 50, preset: 'drift', delay: 0.1, rotate: 8, opacity: 0.72 },
  { top: '21%', left: '44%', size: 38, preset: 'wave', delay: 1.8, rotate: -12, opacity: 0.64 },
  { top: '23%', left: '64%', size: 48, preset: 'drift-reverse', delay: 0.7, rotate: 5, opacity: 0.68 },
  { top: '20%', left: '86%', size: 42, preset: 'sway', delay: 1.5, rotate: -7, opacity: 0.7 },
  { top: '29%', left: '2%', size: 52, preset: 'drift', delay: 0.3, rotate: 11, opacity: 0.69 },
  { top: '31%', left: '20%', size: 44, preset: 'drift-reverse', delay: 1.0, rotate: -14, opacity: 0.65 },
  { top: '28%', left: '40%', size: 46, preset: 'sway', delay: 1.4, rotate: 6, opacity: 0.71 },
  { top: '30%', left: '60%', size: 40, preset: 'wave', delay: 0.6, rotate: -10, opacity: 0.66 },
  { top: '27%', left: '78%', size: 50, preset: 'drift', delay: 1.9, rotate: 9, opacity: 0.73 },
  { top: '26%', left: '96%', size: 42, preset: 'sway', delay: 0.8, rotate: -8, opacity: 0.64 },
  { top: '36%', left: '6%', size: 48, preset: 'wave', delay: 1.1, rotate: 12, opacity: 0.68 },
  { top: '38%', left: '32%', size: 44, preset: 'drift', delay: 0.2, rotate: -6, opacity: 0.7 },
  { top: '35%', left: '50%', size: 52, preset: 'drift-reverse', delay: 1.6, rotate: 7, opacity: 0.67 },
  { top: '37%', left: '70%', size: 38, preset: 'sway', delay: 0.5, rotate: -13, opacity: 0.65 },
  { top: '34%', left: '88%', size: 46, preset: 'drift', delay: 1.3, rotate: 10, opacity: 0.72 },
  { top: '43%', left: '10%', size: 42, preset: 'drift-reverse', delay: 0.9, rotate: -9, opacity: 0.66 },
  { top: '45%', left: '28%', size: 50, preset: 'sway', delay: 1.7, rotate: 14, opacity: 0.7 },
  { top: '42%', left: '48%', size: 44, preset: 'wave', delay: 0.4, rotate: -5, opacity: 0.68 },
  { top: '44%', left: '66%', size: 48, preset: 'drift', delay: 1.2, rotate: 8, opacity: 0.69 },
  { top: '41%', left: '84%', size: 40, preset: 'sway', delay: 0.7, rotate: -11, opacity: 0.64 },
  { top: '50%', left: '4%', size: 54, preset: 'drift', delay: 1.5, rotate: 6, opacity: 0.71 },
  { top: '52%', left: '22%', size: 42, preset: 'wave', delay: 0.3, rotate: -15, opacity: 0.65 },
  { top: '49%', left: '42%', size: 46, preset: 'drift-reverse', delay: 1.8, rotate: 9, opacity: 0.68 },
  { top: '51%', left: '62%', size: 50, preset: 'sway', delay: 0.6, rotate: -7, opacity: 0.72 },
  { top: '48%', left: '82%', size: 44, preset: 'drift', delay: 1.0, rotate: 12, opacity: 0.67 },
  { top: '57%', left: '14%', size: 48, preset: 'sway', delay: 1.4, rotate: -8, opacity: 0.69 },
  { top: '59%', left: '36%', size: 40, preset: 'drift', delay: 0.1, rotate: 5, opacity: 0.66 },
  { top: '56%', left: '54%', size: 52, preset: 'drift-reverse', delay: 1.6, rotate: -12, opacity: 0.7 },
  { top: '58%', left: '76%', size: 46, preset: 'wave', delay: 0.8, rotate: 10, opacity: 0.68 },
  { top: '55%', left: '92%', size: 42, preset: 'sway', delay: 1.3, rotate: -6, opacity: 0.64 },
  { top: '64%', left: '6%', size: 44, preset: 'drift-reverse', delay: 0.5, rotate: 11, opacity: 0.67 },
  { top: '66%', left: '24%', size: 50, preset: 'wave', delay: 1.9, rotate: -9, opacity: 0.71 },
  { top: '63%', left: '46%', size: 38, preset: 'sway', delay: 0.2, rotate: 7, opacity: 0.65 },
  { top: '65%', left: '68%', size: 48, preset: 'drift', delay: 1.1, rotate: -14, opacity: 0.69 },
  { top: '62%', left: '88%', size: 42, preset: 'drift-reverse', delay: 0.9, rotate: 8, opacity: 0.66 },
  { top: '71%', left: '12%', size: 52, preset: 'drift', delay: 1.7, rotate: -10, opacity: 0.72 },
  { top: '73%', left: '34%', size: 44, preset: 'sway', delay: 0.4, rotate: 13, opacity: 0.67 },
  { top: '70%', left: '52%', size: 46, preset: 'wave', delay: 1.5, rotate: -7, opacity: 0.68 },
  { top: '72%', left: '72%', size: 50, preset: 'drift-reverse', delay: 0.7, rotate: 6, opacity: 0.7 },
  { top: '69%', left: '90%', size: 40, preset: 'sway', delay: 1.2, rotate: -11, opacity: 0.64 },
  { top: '78%', left: '2%', size: 48, preset: 'wave', delay: 0.3, rotate: 9, opacity: 0.69 },
  { top: '80%', left: '20%', size: 42, preset: 'drift', delay: 1.6, rotate: -8, opacity: 0.66 },
  { top: '77%', left: '40%', size: 54, preset: 'sway', delay: 0.8, rotate: 12, opacity: 0.71 },
  { top: '79%', left: '60%', size: 44, preset: 'drift-reverse', delay: 1.0, rotate: -5, opacity: 0.67 },
  { top: '76%', left: '80%', size: 46, preset: 'drift', delay: 1.8, rotate: 10, opacity: 0.7 },
  { top: '75%', left: '96%', size: 38, preset: 'wave', delay: 0.6, rotate: -13, opacity: 0.63 },
  { top: '85%', left: '8%', size: 46, preset: 'sway', delay: 1.3, rotate: 7, opacity: 0.68 },
  { top: '87%', left: '30%', size: 50, preset: 'drift', delay: 0.1, rotate: -9, opacity: 0.72 },
  { top: '84%', left: '50%', size: 42, preset: 'drift-reverse', delay: 1.4, rotate: 11, opacity: 0.65 },
  { top: '86%', left: '70%', size: 48, preset: 'wave', delay: 0.5, rotate: -6, opacity: 0.69 },
  { top: '83%', left: '88%', size: 44, preset: 'sway', delay: 1.7, rotate: 8, opacity: 0.66 },
  { top: '92%', left: '16%', size: 52, preset: 'drift', delay: 0.9, rotate: -12, opacity: 0.7 },
  { top: '94%', left: '38%', size: 40, preset: 'sway', delay: 1.5, rotate: 5, opacity: 0.64 },
  { top: '91%', left: '56%', size: 46, preset: 'wave', delay: 0.2, rotate: -10, opacity: 0.68 },
  { top: '93%', left: '76%', size: 50, preset: 'drift-reverse', delay: 1.1, rotate: 14, opacity: 0.71 },
  { top: '90%', left: '94%', size: 42, preset: 'drift', delay: 0.7, rotate: -7, opacity: 0.67 },
  { top: '97%', left: '6%', size: 44, preset: 'sway', delay: 1.8, rotate: 9, opacity: 0.69 },
  { top: '98%', left: '26%', size: 48, preset: 'drift-reverse', delay: 0.4, rotate: -11, opacity: 0.66 },
  { top: '96%', left: '48%', size: 42, preset: 'wave', delay: 1.2, rotate: 6, opacity: 0.7 },
  { top: '99%', left: '68%', size: 54, preset: 'drift', delay: 0.8, rotate: -8, opacity: 0.68 },
  { top: '95%', left: '86%', size: 46, preset: 'sway', delay: 1.6, rotate: 12, opacity: 0.72 },
].map((item, index) => ({
  ...item,
  src: fruitSources[index % fruitSources.length],
  preset: presets[index % presets.length],
}))

export default function LowerPageFruitDecor() {
  return (
    <div className="lp-lower-fruit-decor" aria-hidden>
      {decorItems.map((item, index) => (
        <div
          key={`lower-fruit-${index}`}
          className="lp-lower-fruit-decor-item"
          style={{
            top: item.top,
            left: item.left,
            width: item.size,
            opacity: item.opacity,
          }}
        >
          <Floating
            preset={item.preset}
            delay={item.delay}
            distance={12 + (index % 4) * 2}
            drift={6 + (index % 3) * 2}
            rotate={item.rotate}
            duration={5.5 + (index % 6) * 0.8}
          >
            <img src={item.src} alt="" draggable={false} />
          </Floating>
        </div>
      ))}
    </div>
  )
}
