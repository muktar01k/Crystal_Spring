import Reveal from './Reveal'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeaderProps) {
  return (
    <Reveal className={`lp-header lp-header--${align}${light ? ' lp-header--light' : ''}`}>
      <p className="lp-eyebrow">{eyebrow}</p>
      <span className="lp-header-accent" aria-hidden />
      <h2 className="lp-title">{title}</h2>
      {description && <p className="lp-desc">{description}</p>}
    </Reveal>
  )
}
