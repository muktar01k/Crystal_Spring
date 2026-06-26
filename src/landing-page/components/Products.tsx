import Floating from './Floating'

const products = [
  {
    id: 'water',
    title: 'Spring Water',
    tagline: 'Pure • Fresh • Premium',
    description:
      'Naturally filtered spring water, rich in minerals and bottled at the source for maximum freshness.',
    accent: 'brand-blue',
    preset: 'drop' as const,
  },
  {
    id: 'yoghurt',
    title: 'Premium Yoghurt',
    tagline: 'Creamy • Natural • Delicious',
    description:
      'Crafted from the finest ingredients with live cultures for a smooth, wholesome taste.',
    accent: 'brand-green',
    preset: 'sway' as const,
  },
]

export default function Products() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        {products.map((product, i) => (
          <Floating key={product.id} preset={product.preset} delay={i * 0.4}>
            <article
              id={product.id}
              className={`scroll-mt-28 rounded-3xl border p-8 ${
                product.accent === 'brand-green'
                  ? 'border-brand-green/30 bg-brand-green/5'
                  : 'border-brand-blue/30 bg-brand-blue/5'
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-widest ${
                  product.accent === 'brand-green' ? 'text-brand-green' : 'text-brand-sky'
                }`}
              >
                {product.tagline}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-brand-white">{product.title}</h2>
              <p className="mt-3 leading-relaxed text-brand-silver">{product.description}</p>
            </article>
          </Floating>
        ))}
      </div>
    </section>
  )
}
