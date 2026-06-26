import Reveal from '../components/Reveal'

const quickLinks = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
]

const supportLinks = [
  { label: 'Contact Us', href: '#contact' },
  { label: 'Wholesale', href: 'mailto:wholesale@crystalspring.com' },
  { label: 'FAQs', href: '#contact' },
]

export default function SiteFooter() {
  return (
    <footer id="contact" className="lp-footer scroll-mt-24">
      <div className="lp-container">
        <div className="lp-footer-grid">
          <Reveal className="lp-footer-brand">
            <img src="/logo.png" alt="Crystal Spring" />
            <p>
              Crystal Spring — Water &amp; Yoghurt Manufacturing Industries. Pure water, creamy
              yogurt, and quality your family can enjoy every day.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lp-footer-col">
            <h4>Navigate</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="lp-footer-col">
            <h4>Support</h4>
            <ul>
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="lp-footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:hello@crystalspring.com">hello@crystalspring.com</a>
              </li>
              <li>
                <a href="tel:+2348000000000">+234 800 000 0000</a>
              </li>
              <li>Crystal Spring HQ, Nigeria</li>
            </ul>
          </Reveal>
        </div>

        <div className="lp-footer-bottom">
          <p>&copy; {new Date().getFullYear()} Crystal Spring Limited. All rights reserved.</p>
          <p>Pure. Fresh. Naturally Better.</p>
        </div>
      </div>
    </footer>
  )
}
