import { motion } from 'framer-motion'
import BrandIcon, { type BrandIconName } from '../components/BrandIcon'
import { StaggerReveal, staggerChild } from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const features: {
  icon: BrandIconName
  title: string
  description: string
}[] = [
  {
    icon: 'water',
    title: 'Naturally Filtered',
    description:
      'Water passes through mineral-rich layers for unmatched purity, crisp taste, and natural balance.',
  },
  {
    icon: 'leaf',
    title: 'Sustainably Sourced',
    description:
      'We protect spring ecosystems with responsible harvesting and eco-conscious packaging choices.',
  },
  {
    icon: 'lab',
    title: 'Lab Tested',
    description:
      'Every batch is rigorously tested to exceed international safety and quality standards.',
  },
  {
    icon: 'yogurt',
    title: 'Live Cultures',
    description:
      'Our yogurt is packed with beneficial cultures for a smooth, wholesome, creamy experience.',
  },
  {
    icon: 'cold',
    title: 'Cold Chain Fresh',
    description:
      'From production to delivery, products stay chilled to lock in peak freshness.',
  },
  {
    icon: 'shield',
    title: 'Family Trusted',
    description:
      'Loved by households across communities for taste, consistency, and everyday reliability.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="lp-section lp-section--lower scroll-mt-24">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Why Crystal Spring"
          title="Quality You Can Taste. Trust You Can Count On."
          description="From source to shelf, every detail is designed around freshness, safety, and delight."
        />

        <StaggerReveal className="lp-features-grid">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              variants={staggerChild}
              className="lp-feature-card"
              data-accent={index % 3}
            >
              <div className="lp-feature-icon">
                <BrandIcon name={feature.icon} size={26} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="lp-feature-shine" aria-hidden />
            </motion.article>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
