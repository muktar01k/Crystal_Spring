import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

export default function CtaSection() {
  return (
    <section className="lp-section lp-section--lower">
      <div className="lp-container">
        <Reveal>
          <div className="lp-cta-inner">
            <motion.h2
              className="lp-cta-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              Ready to Refresh Your Day?
            </motion.h2>
            <motion.p
              className="lp-cta-desc"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Stock Crystal Spring water and yogurt for your home, store, or business. Freshness
              delivered, quality guaranteed.
            </motion.p>
            <motion.div
              className="lp-cta-actions"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href="#contact" className="lp-btn lp-btn--white">
                Get In Touch
              </a>
              <a href="#products" className="lp-btn lp-btn--outline">
                View Products
              </a>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
