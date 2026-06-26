import './ProductHero.css'

export default function ProductHero() {
  return (
    <>
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-bg-sky" aria-hidden />
        <img
          src="/cloudmist.png"
          alt=""
          aria-hidden
          draggable={false}
          className="hero-bg-layer hero-bg-cloud"
        />
        <img
          src="/waterbackground.png"
          alt=""
          aria-hidden
          draggable={false}
          className="hero-bg-layer hero-bg-water"
        />
        <img src="/iceblock.png" alt="" aria-hidden className="hero-bg-deco hero-bg-ice-1" />
        <img src="/iceblock.png" alt="" aria-hidden className="hero-bg-deco hero-bg-ice-2" />
        <img src="/iceblock.png" alt="" aria-hidden className="hero-bg-deco hero-bg-ice-3" />
        <img src="/icecube.png" alt="" aria-hidden className="hero-bg-deco hero-bg-ice-4" />
        <img src="/icecube.png" alt="" aria-hidden className="hero-bg-deco hero-bg-ice-5" />
        <img src="/blackberry.png" alt="" aria-hidden className="hero-bg-deco hero-bg-berry-1" />
        <img src="/Grape.png" alt="" aria-hidden className="hero-bg-deco hero-bg-berry-2" />
        <img src="/halfgrape.png" alt="" aria-hidden className="hero-bg-deco hero-bg-berry-3" />
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">
          <img src="/logo.png" alt="Creamy logo mark" className="nav-logo-img" />
          <span className="nav-brand">Creamy</span>
        </div>

        <div className="nav-center">
          <button type="button" className="nav-menu-img" aria-label="Menu">
            <span className="nav-menu-line" />
            <span className="nav-menu-line" />
            <span className="nav-menu-line" />
          </button>
        </div>

        <div className="nav-links">
          <img src="/icons.svg" alt="nav icon" className="nav-icon-img" />
          <span className="nav-link-shop">Shop</span>
          <span className="nav-link-cart">Cart</span>
        </div>
      </nav>

      {/* Hero headline */}
      <section className="hero-section">
        <img
          src="/berry.png"
          alt="berry decoration"
          className="deco-berry-top-right asset-screen"
        />

        <div className="hero-text-block">
          <div className="berries-row-top">
            <img
              src="/berry.png"
              alt="blueberry"
              className="berry-float berry-tl asset-screen"
            />
            <img
              src="/Strawberry.png"
              alt="berries"
              className="berry-float berry-tr asset-screen"
            />
          </div>

          <h1 className="hero-headline">
            Table Water &amp;
            <br />
            Yogurt Delight
          </h1>

          <p className="hero-subtext">
            Hydration meets nutrition &ndash; enjoy the pure freshness
            <br />
            of crisp table water paired with creamy yogurt and real berries.
          </p>
        </div>

        <div className="products-row">
          <img
            src="/halfstrawberry.png"
            alt="berry left"
            className="berry-float berry-prod-left asset-screen"
          />

          <div className="product-card yogurt-card">
            <img
              src="/yogurtandwater.png"
              alt="frozen yogurt"
              className="product-img yogurt-img asset-screen"
            />
            <div className="yogurt-labels">
              <p className="yogurt-frozen">FROZEN</p>
              <p className="yogurt-yogurt">YOGURT</p>
              <p className="yogurt-berry">with Berry Swirl</p>
            </div>
          </div>

          <div className="product-card water-card">
            <img
              src="/yogurtandwater.png"
              alt="table water"
              className="product-img water-img asset-screen"
            />
            <div className="water-labels">
              <p className="water-pure">PURE &amp; REFRESHING</p>
              <p className="water-table">
                TABLE
                <br />
                WATER
              </p>
              <div className="water-purified">
                <img
                  src="/icecube.png"
                  alt="naturally purified icon"
                  className="purified-icon asset-screen"
                />
                <span className="purified-text">Naturally Purified</span>
              </div>
              <p className="water-ml">500 ml</p>
            </div>
          </div>

          <div className="enjoy-badge">
            <img
              src="/enjoytag.png"
              alt=""
              aria-hidden
              className="enjoy-badge-img asset-screen"
            />
            <span className="enjoy-text">
              Enjoy
              <br />
              the
              <br />
              Creamy
            </span>
          </div>

          <img
            src="/berry.png"
            alt="berry right"
            className="berry-float berry-prod-right asset-screen"
          />
        </div>
      </section>
    </>
  )
}
