import { motion } from 'framer-motion'
import BrandIcon from '../components/BrandIcon'
import { StaggerReveal, staggerChild } from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const testimonials = [
  {
    quote:
      'Crystal Spring water tastes incredibly fresh. It has become the only brand our family buys — we can really tell the difference.',
    name: 'Amara O.',
    role: 'Lagos, Nigeria',
    initial: 'A',
  },
  {
    quote:
      'The yogurt is so creamy and smooth. My kids love it and I love knowing it is made with real, quality ingredients.',
    name: 'David K.',
    role: 'Abuja, Nigeria',
    initial: 'D',
  },
  {
    quote:
      'We stock Crystal Spring at our store because customers keep coming back for it. Consistent quality every single time.',
    name: 'Fatima M.',
    role: 'Retail Partner',
    initial: 'F',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="lp-section lp-section--lower">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Testimonials"
          title="Loved By Families & Partners"
          description="Real stories from people who make Crystal Spring part of their everyday life."
        />

        <StaggerReveal className="lp-testimonials-grid">
          {testimonials.map((item) => (
            <motion.article key={item.name} variants={staggerChild} className="lp-testimonial">
              <div className="lp-testimonial-quote-icon" aria-hidden>
                <BrandIcon name="quote" size={28} />
              </div>
              <div className="lp-testimonial-stars" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <BrandIcon key={i} name="star" size={14} />
                ))}
              </div>
              <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
              <div className="lp-testimonial-author">
                <div className="lp-testimonial-avatar">{item.initial}</div>
                <div>
                  <p className="lp-testimonial-name">{item.name}</p>
                  <p className="lp-testimonial-role">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
