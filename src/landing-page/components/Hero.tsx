import Floating from './Floating'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-blue/25 via-brand-navy to-brand-navy" />

      <Floating
        preset="drift"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-blue/15 blur-3xl"
        distance={28}
        duration={10}
      />

      <Floating
        preset="pulse"
        className="pointer-events-none absolute -left-8 top-32 h-24 w-24 rounded-full border border-brand-sky/25 bg-brand-blue/10 blur-sm"
        delay={0.5}
        duration={4}
      />
      <Floating
        preset="drift-reverse"
        className="pointer-events-none absolute -right-4 top-48 h-16 w-16 rounded-2xl border border-brand-sky/20 bg-brand-sky/10"
        delay={1.2}
        rotate={12}
      />
      <Floating
        preset="pulse"
        className="pointer-events-none absolute bottom-16 left-1/4 h-12 w-12 rounded-full bg-brand-sky/20"
        delay={2}
        duration={3.8}
        scale={1.12}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Floating preset="drop" distance={18} duration={5} className="mx-auto mb-8 w-fit">
          <img
            src="/logo.png"
            alt="CrystalSpring — Water and Yoghurt Manufacturing Industries"
            className="h-44 w-44 rounded-full object-cover shadow-lg shadow-brand-blue/20 sm:h-52 sm:w-52"
          />
        </Floating>

        <Floating preset="wave" delay={0.3}>
          <p className="mb-4 inline-block rounded-full border border-brand-blue/40 bg-brand-blue/10 px-4 py-1 text-sm text-brand-sky">
            Pure &bull; Fresh &bull; Premium
          </p>
        </Floating>

        <h1 className="text-4xl font-bold tracking-tight text-brand-white sm:text-6xl">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-brand-sky to-brand-blue bg-clip-text text-transparent">
            CrystalSpring
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-brand-silver">
          Premium water and yoghurt manufacturing — sourced from pristine springs,
          crafted with care for a healthier tomorrow.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Floating preset="drop" distance={8} duration={4} delay={0.8}>
            <a
              href="#contact"
              className="block w-full rounded-full bg-brand-blue px-8 py-3 text-center font-medium text-brand-white transition hover:bg-brand-sky sm:w-auto"
            >
              Order Now
            </a>
          </Floating>
          <Floating preset="sway" distance={6} delay={1.2}>
            <a
              href="#features"
              className="block w-full rounded-full border border-brand-sky/50 px-8 py-3 text-center font-medium text-brand-sky transition hover:border-brand-blue hover:text-brand-white sm:w-auto"
            >
              Learn More
            </a>
          </Floating>
        </div>
      </div>
    </section>
  )
}
