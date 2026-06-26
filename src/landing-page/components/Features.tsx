import Floating, { type FloatPreset } from './Floating'

const features: {
  title: string
  description: string
  icon: string
  preset: FloatPreset
  iconPreset: FloatPreset
  delay: number
}[] = [
  {
    title: 'Naturally Filtered',
    description:
      'Water passes through layers of mineral-rich rock for unmatched purity and taste.',
    icon: '💧',
    preset: 'drift',
    iconPreset: 'drop',
    delay: 0,
  },
  {
    title: 'Sustainably Sourced',
    description:
      'We protect spring ecosystems with responsible harvesting and zero-waste packaging.',
    icon: '🌿',
    preset: 'drift-reverse',
    iconPreset: 'sway',
    delay: 0.6,
  },
  {
    title: 'Lab Tested',
    description:
      'Every batch is tested to exceed international safety and quality standards.',
    icon: '🔬',
    preset: 'drift',
    iconPreset: 'pulse',
    delay: 1.2,
  },
]

export default function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-brand-white sm:text-4xl">
            Why CrystalSpring?
          </h2>
          <p className="mt-4 text-brand-silver">
            Quality you can taste, trust you can count on.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Floating
              key={feature.title}
              preset={feature.preset}
              className="h-full"
              delay={feature.delay}
              distance={12}
            >
              <article className="h-full rounded-2xl border border-brand-blue/20 bg-brand-navy/60 p-8 transition hover:border-brand-blue/50 hover:bg-brand-800/40">
                <Floating
                  preset={feature.iconPreset}
                  className="inline-block"
                  delay={feature.delay + 0.3}
                >
                  <span className="text-3xl" role="img" aria-hidden="true">
                    {feature.icon}
                  </span>
                </Floating>
                <h3 className="mt-4 text-xl font-semibold text-brand-white">
                  {feature.title}
                </h3>
                <p className="mt-2 leading-relaxed text-brand-silver">
                  {feature.description}
                </p>
              </article>
            </Floating>
          ))}
        </div>
      </div>
    </section>
  )
}
