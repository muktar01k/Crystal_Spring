import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
]

export default function CrystalNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="crystal-nav">
      <div className="site-container crystal-nav-inner">
        <a href="#" className="crystal-nav-brand">
          <img src="/logo.png" alt="Crystal Spring" className="crystal-nav-logo" />
          <span className="crystal-nav-wordmark">
            <span className="crystal-nav-name">Crystal Spring</span>
            <span className="crystal-nav-tagline">Water &amp; Yoghurt Manufacturing</span>
          </span>
        </a>

        <button
          type="button"
          className={`crystal-nav-toggle${open ? ' crystal-nav-toggle--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`crystal-nav-menu${open ? ' crystal-nav-menu--open' : ''}`}>
          <ul className="crystal-nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="crystal-nav-cta" onClick={() => setOpen(false)}>
            Order Now
          </a>
        </nav>
      </div>
    </header>
  )
}
