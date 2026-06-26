import type { CSSProperties } from 'react'
import { useNavbarScroll } from '../hooks/useNavbarScroll'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Water', href: '#water' },
  { label: 'Yoghurt', href: '#yoghurt' },
  { label: 'Contact', href: '#contact' },
]

type NavbarProps = {
  variant?: 'dark' | 'light'
}

export default function Navbar({ variant = 'dark' }: NavbarProps) {
  const { scrollProgress, isScrolled } = useNavbarScroll()
  const isLight = variant === 'light' && !isScrolled

  const scrollStyle = { '--nav-scroll': scrollProgress } as CSSProperties

  return (
    <header
      className="nav-header fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:px-8 sm:pt-4"
      style={scrollStyle}
    >
      <nav
        className={`nav-pill relative flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-3.5 sm:gap-6 sm:px-8 sm:py-4 lg:max-w-7xl ${
          isScrolled ? 'nav-pill--active' : ''
        }`}
        style={scrollStyle}
      >
        <a href="#" className="group flex shrink-0 items-center gap-3">
          <img
            src="/logo.png"
            alt="CrystalSpring"
            className="h-12 w-12 rounded-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
          />
          <span
            className={`hidden text-base font-semibold sm:inline lg:text-lg ${
              isLight ? 'text-brand-navy' : 'text-brand-white'
            }`}
          >
            CrystalSpring
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex lg:gap-2">
          {navLinks.map((link, i) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`rounded-full px-4 py-2 text-base font-medium transition-all duration-200 hover:scale-105 lg:px-5 ${
                  i === 0
                    ? 'text-brand-green'
                    : isScrolled
                      ? 'text-brand-silver hover:bg-brand-blue/10 hover:text-brand-sky'
                      : isLight
                        ? 'text-brand-navy/75 hover:bg-brand-navy/5 hover:text-brand-navy'
                        : 'text-brand-white/85 hover:bg-white/10 hover:text-brand-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#contact"
            className={`hidden text-base font-medium transition-colors duration-200 sm:inline ${
              isScrolled
                ? 'text-brand-silver hover:text-brand-sky'
                : isLight
                  ? 'text-brand-navy/75 hover:text-brand-navy'
                  : 'text-brand-white/85 hover:text-brand-white'
            }`}
          >
            Log in
          </a>

          <a
            href="#contact"
            className={`hidden rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-all duration-200 hover:scale-105 sm:inline-block ${
              isScrolled
                ? 'border border-brand-green/40 bg-brand-green/15 text-brand-green hover:bg-brand-green/25'
                : isLight
                  ? 'border border-brand-green/50 bg-brand-green/10 text-brand-navy hover:bg-brand-green/20'
                  : 'border border-brand-white/25 bg-brand-white/10 text-brand-white hover:bg-brand-white/20'
            }`}
          >
            Sign up
          </a>

          <a
            href="#contact"
            className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-brand-white shadow-md shadow-brand-blue/30 transition-all duration-200 hover:scale-105 hover:bg-brand-sky hover:shadow-brand-blue/50 sm:px-7 sm:py-3 sm:text-base"
          >
            Order Now
          </a>
        </div>
      </nav>
    </header>
  )
}
