import CrystalNavbar from './components/CrystalNavbar'
import FloatingHero from './components/FloatingHero'
import LowerPageFruitDecor from './components/LowerPageFruitDecor'
import './landing-page.css'
import AboutSection, { StatsSection } from './sections/AboutSection'
import CtaSection from './sections/CtaSection'
import FeaturesSection from './sections/FeaturesSection'
import ProcessSection from './sections/ProcessSection'
import ProductsSection from './sections/ProductsSection'
import SiteFooter from './sections/SiteFooter'
import TestimonialsSection from './sections/TestimonialsSection'

export default function LandingPage() {
  return (
    <div className="lp-page">
      <CrystalNavbar />
      <main>
        <FloatingHero />
        <ProductsSection />
        <div className="lp-lower-stage">
          <LowerPageFruitDecor />
          <AboutSection />
          <StatsSection />
          <FeaturesSection />
          <ProcessSection />
          <TestimonialsSection />
          <CtaSection />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
