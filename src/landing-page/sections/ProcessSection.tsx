import { motion } from 'framer-motion'
import { StaggerReveal, staggerChild } from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const steps = [
  {
    title: 'Source',
    description: 'Water drawn from protected natural springs. Yogurt made from premium farm-fresh milk.',
  },
  {
    title: 'Purify & Craft',
    description: 'Multi-stage filtration and small-batch yogurt production with live cultures.',
  },
  {
    title: 'Test & Certify',
    description: 'Every batch passes strict lab testing before it ever reaches your home.',
  },
  {
    title: 'Deliver Fresh',
    description: 'Cold-chain logistics bring Crystal Spring products to stores and families nationwide.',
  },
]

export default function ProcessSection() {
  return (
    <section className="lp-section lp-section--lower">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Our Process"
          title="From Spring to Spoon. Bottle to Table."
          description="A transparent journey built on care, science, and an obsession with freshness."
        />

        <StaggerReveal className="lp-process-track">
          {steps.map((step) => (
            <motion.div key={step.title} variants={staggerChild} className="lp-process-step">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
