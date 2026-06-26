import { motion, type Variants } from 'framer-motion'
import BrandIcon from '../components/BrandIcon'
import ProductsFruitDecor from '../components/ProductsFruitDecor'
import Reveal, { StaggerReveal } from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const products = [
  {
    id: 'water',
    name: 'Crystal Spring Water',
    tag: 'Pure • Fresh • Premium',
    description:
      'Naturally filtered spring water, rich in minerals and bottled at the source for maximum freshness and crisp taste.',
    image: '/tablewater.png',
    variant: 'water' as const,
  },
  {
    id: 'yogurt',
    name: 'Creamy Yogurt',
    tag: 'Creamy • Natural • Delicious',
    description:
      'Crafted from the finest ingredients with live cultures for a smooth, wholesome taste your whole family will love.',
    image: '/yogurt3.png',
    variant: 'yogurt' as const,
  },
]

const productCardVariants: Variants[] = [
  {
    hidden: { opacity: 0, x: -56, y: 40, scale: 0.9, rotate: -3 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  },
  {
    hidden: { opacity: 0, x: 56, y: 40, scale: 0.9, rotate: 3 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  },
]

const productImageVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.82 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

const productBodyVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function ProductsSection() {
  return (
    <section id="products" className="lp-section lp-section--products scroll-mt-24">
      <ProductsFruitDecor />
      <div className="lp-container">
        <SectionHeader
          eyebrow="Our Products"
          title="Pure Water. Creamy Yogurt. Naturally Better."
          description="Two essentials, one promise — quality you can taste and trust every single day."
        />

        <StaggerReveal className="lp-products-grid" stagger={0.22}>
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              variants={productCardVariants[index]}
              className={`lp-product-card lp-product-card--${product.variant}`}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="lp-product-card-bg" aria-hidden />
              <motion.div className="lp-product-visual" variants={productImageVariants}>
                <motion.img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  whileHover={{ scale: 1.06, transition: { duration: 0.35 } }}
                />
              </motion.div>
              <motion.div className="lp-product-card-body" variants={productBodyVariants}>
                <span className="lp-product-tag">{product.tag}</span>
                <h3 className="lp-product-name">{product.name}</h3>
                <p className="lp-product-desc">{product.description}</p>
                <a href="#contact" className="lp-product-link">
                  Order Now
                  <BrandIcon name="arrow" size={16} />
                </a>
              </motion.div>
            </motion.article>
          ))}
        </StaggerReveal>

        <Reveal delay={0.2} className="lp-products-showcase">
          <div
            style={{
              marginTop: 'clamp(2.5rem, 5vh, 3.5rem)',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <motion.img
              src="/YogurtandWater.png"
              alt="Crystal Spring water and yogurt"
              loading="lazy"
              initial={{ opacity: 0, y: 48, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: 'min(100%, 520px)',
                height: 'auto',
                filter: 'drop-shadow(0 20px 40px rgb(11 95 165 / 0.15))',
              }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
