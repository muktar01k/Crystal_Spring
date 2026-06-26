import ProductHero from './components/ProductHero'
import './delight.css'

export default function DelightLandingPage() {
  return (
    <div className="app-shell" data-codia-role="app_shell">
      <div className="scroll-content" data-codia-role="scroll_content">
        <div data-codia-role="shared_rail">
          <ProductHero />
        </div>
      </div>
    </div>
  )
}
