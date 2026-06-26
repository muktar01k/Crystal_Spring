import ProductShowcase from './ProductShowcase'

export default function DelightHero() {
  return (
    <section className="delight-hero px-4 pb-10 pt-28 sm:px-6 sm:pt-32 md:pt-36">
      <div className="delight-sky" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <h1 className="delight-heading text-[clamp(2.4rem,7.5vw,5.4rem)]">
          Table Water &amp; Yogurt Delight
        </h1>

        <p className="delight-subtext mx-auto mt-4 max-w-3xl text-[clamp(0.95rem,2.2vw,1.35rem)] leading-snug sm:mt-5">
          Hydration meets nutrition – enjoy the pure freshness of crisp table water
          paired with creamy yogurt and real berries.
        </p>
      </div>

      <div className="relative z-10 mx-auto mt-1 max-w-6xl sm:mt-2">
        <ProductShowcase />
      </div>
    </section>
  )
}
