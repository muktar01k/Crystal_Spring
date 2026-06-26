import type { CSSProperties } from 'react'

type SceneAssetProps = {
  src: string
  alt: string
  className?: string
  style?: CSSProperties
  variant?: 'default' | 'ice' | 'submerged'
  hidden?: boolean
}

function SceneAsset({ src, alt, className = '', style, variant = 'default', hidden }: SceneAssetProps) {
  const variantClass =
    variant === 'ice' ? 'asset-ice' : variant === 'submerged' ? 'asset-submerged' : 'asset-bold'

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={hidden || undefined}
      className={`asset-screen pointer-events-none h-auto max-w-none select-none ${variantClass} ${className}`}
      style={style}
      draggable={false}
    />
  )
}

export default function ProductShowcase() {
  return (
    <div className="hero-stage">
      {/* Layer 1 — water splash base (back) */}
      <SceneAsset
        src="/waterbackground.png"
        alt=""
        hidden
        className="absolute bottom-[-6%] left-1/2 z-[5] w-[108%] max-w-none -translate-x-1/2"
      />

      {/* Layer 2 — grapes tucked into splash / behind products */}
      <SceneAsset
        src="/Grape.png"
        alt=""
        hidden
        variant="submerged"
        className="absolute bottom-[4%] left-[8%] z-[8] w-[72px] sm:w-[92px] md:w-[110px]"
        style={{ transform: 'rotate(-22deg)' }}
      />
      <SceneAsset
        src="/halfgrape.png"
        alt=""
        hidden
        variant="submerged"
        className="absolute bottom-[2%] right-[14%] z-[8] w-[80px] sm:w-[100px] md:w-[120px]"
        style={{ transform: 'rotate(18deg)' }}
      />
      <SceneAsset
        src="/blackberry.png"
        alt=""
        hidden
        variant="submerged"
        className="absolute bottom-[0%] left-[2%] z-[9] w-[88px] sm:w-[108px] md:w-[130px]"
        style={{ transform: 'rotate(-8deg)' }}
      />

      {/* Layer 3 — ice in the splash pool */}
      <SceneAsset
        src="/icecube.png"
        alt=""
        hidden
        variant="ice"
        className="absolute bottom-[6%] left-[22%] z-[12] w-[52px] sm:w-[64px] md:w-[76px]"
        style={{ transform: 'rotate(-14deg)' }}
      />
      <SceneAsset
        src="/icecube.png"
        alt=""
        hidden
        variant="ice"
        className="absolute bottom-[3%] left-[38%] z-[12] w-[44px] sm:w-[56px] md:w-[68px]"
        style={{ transform: 'rotate(8deg)' }}
      />
      <SceneAsset
        src="/iceblock.png"
        alt=""
        hidden
        variant="ice"
        className="absolute bottom-[1%] right-[24%] z-[12] w-[70px] sm:w-[88px] md:w-[104px]"
        style={{ transform: 'rotate(12deg)' }}
      />
      <SceneAsset
        src="/icecube.png"
        alt=""
        hidden
        variant="ice"
        className="absolute bottom-[8%] right-[8%] z-[12] w-[48px] sm:w-[60px] md:w-[72px]"
        style={{ transform: 'rotate(-6deg)' }}
      />

      {/* Layer 4 — main products */}
      <SceneAsset
        src="/yogurtandwater.png"
        alt="CrystalSpring frozen yoghurt and table water"
        className="absolute bottom-[2%] left-1/2 z-[20] w-[82%] max-w-[640px] -translate-x-1/2 sm:w-[78%] md:max-w-[720px]"
      />

      {/* Layer 5 — floating ice (air) */}
      <SceneAsset
        src="/icecube.png"
        alt=""
        hidden
        variant="ice"
        className="absolute left-[28%] top-[8%] z-[28] w-[56px] sm:w-[68px] md:w-[80px]"
        style={{ transform: 'rotate(-18deg)' }}
      />
      <SceneAsset
        src="/icecube.png"
        alt=""
        hidden
        variant="ice"
        className="absolute right-[30%] top-[4%] z-[28] w-[48px] sm:w-[58px] md:w-[70px]"
        style={{ transform: 'rotate(14deg)' }}
      />
      <SceneAsset
        src="/icecube.png"
        alt=""
        hidden
        variant="ice"
        className="absolute right-[12%] top-[22%] z-[28] w-[62px] sm:w-[74px] md:w-[88px]"
        style={{ transform: 'rotate(-10deg)' }}
      />
      <SceneAsset
        src="/iceblock.png"
        alt=""
        hidden
        variant="ice"
        className="absolute left-[6%] top-[28%] z-[28] w-[64px] sm:w-[78px] md:w-[92px]"
        style={{ transform: 'rotate(20deg)' }}
      />

      {/* Layer 6 — strawberries (repeated) */}
      <SceneAsset
        src="/Strawberry.png"
        alt=""
        hidden
        className="absolute left-[1%] top-[14%] z-[32] w-[74px] sm:w-[92px] md:w-[108px]"
        style={{ transform: 'rotate(-24deg)' }}
      />
      <SceneAsset
        src="/Strawberry.png"
        alt=""
        hidden
        className="absolute left-[18%] top-[2%] z-[32] w-[64px] sm:w-[78px] md:w-[92px]"
        style={{ transform: 'rotate(16deg)' }}
      />
      <SceneAsset
        src="/halfstrawberry.png"
        alt=""
        hidden
        className="absolute left-[34%] top-[0%] z-[32] w-[58px] sm:w-[72px] md:w-[86px]"
        style={{ transform: 'rotate(-12deg)' }}
      />
      <SceneAsset
        src="/halfstrawberry.png"
        alt=""
        hidden
        className="absolute right-[26%] top-[6%] z-[32] w-[54px] sm:w-[66px] md:w-[80px]"
        style={{ transform: 'rotate(22deg)' }}
      />
      <SceneAsset
        src="/Strawberry.png"
        alt=""
        hidden
        className="absolute right-[4%] top-[12%] z-[32] w-[68px] sm:w-[84px] md:w-[100px]"
        style={{ transform: 'rotate(18deg)' }}
      />
      <SceneAsset
        src="/starww.png"
        alt=""
        hidden
        className="absolute right-[38%] top-[0%] z-[32] w-[60px] sm:w-[72px] md:w-[86px]"
        style={{ transform: 'rotate(-8deg)' }}
      />

      {/* Layer 7 — berries & extras */}
      <SceneAsset
        src="/berry.png"
        alt=""
        hidden
        className="absolute left-[10%] top-[36%] z-[32] w-[40px] sm:w-[48px] md:w-[56px]"
      />
      <SceneAsset
        src="/berry.png"
        alt=""
        hidden
        className="absolute left-[24%] top-[42%] z-[32] w-[34px] sm:w-[42px] md:w-[50px]"
        style={{ transform: 'rotate(10deg)' }}
      />
      <SceneAsset
        src="/berry.png"
        alt=""
        hidden
        className="absolute right-[20%] top-[32%] z-[32] w-[38px] sm:w-[46px] md:w-[54px]"
      />
      <SceneAsset
        src="/blackberry.png"
        alt=""
        hidden
        className="absolute right-[6%] top-[38%] z-[32] w-[72px] sm:w-[88px] md:w-[104px]"
        style={{ transform: 'rotate(6deg)' }}
      />
      <SceneAsset
        src="/Straw.png"
        alt=""
        hidden
        className="absolute right-[42%] top-[18%] z-[32] w-[46px] sm:w-[56px] md:w-[66px]"
        style={{ transform: 'rotate(32deg)' }}
      />

      {/* Enjoy tag */}
      <SceneAsset
        src="/enjoytag.png"
        alt="Enjoy the Creamy"
        className="absolute right-[0%] top-[34%] z-[40] w-[96px] sm:right-[2%] sm:w-[118px] md:w-[140px]"
      />
    </div>
  )
}
