import type { ReactNode } from 'react'

type BrandIconName =
  | 'water'
  | 'leaf'
  | 'lab'
  | 'yogurt'
  | 'cold'
  | 'shield'
  | 'star'
  | 'quote'
  | 'arrow'

type BrandIconProps = {
  name: BrandIconName
  size?: number
  className?: string
}

const paths: Record<BrandIconName, ReactNode> = {
  water: (
    <path
      fill="currentColor"
      d="M12 2.5c2.2 3.8 5 7.4 5 10.8a5 5 0 1 1-10 0c0-3.4 2.8-7 5-10.8Zm0 14.3a3.5 3.5 0 0 0 3.5-3.5c0-2.1-1.6-4.6-3.5-7.4-1.9 2.8-3.5 5.3-3.5 7.4A3.5 3.5 0 0 0 12 16.8Z"
    />
  ),
  leaf: (
    <path
      fill="currentColor"
      d="M19.5 4.5C16 3 11.5 4 8.5 7 5.5 10 4.5 14.5 6 18c3.5-1.5 8-2.5 11-5.5 2.4-2.4 3.2-5.6 2.5-8Zm-9 9.5c-2.2 2.2-5.2 3.2-8.2 3.8.6-3 1.6-6 3.8-8.2 2.4-2.4 5.6-3.4 8.8-3.1-.3 3.2-1.3 6.2-4.4 7.5Z"
    />
  ),
  lab: (
    <>
      <path
        fill="currentColor"
        d="M9 3h6v2h-2v5.6l4.2 7.1a2 2 0 0 1-1.7 3H8.5a2 2 0 0 1-1.7-3L11 10.6V5H9V3Z"
      />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </>
  ),
  yogurt: (
    <path
      fill="currentColor"
      d="M8 4h8l-1 3H9L8 4Zm-1 5h10l-1.2 9.5a2 2 0 0 1-2 1.5H10.2a2 2 0 0 1-2-1.5L7 9Zm3.5 2v5h3v-5h-3Z"
    />
  ),
  cold: (
    <path
      fill="currentColor"
      d="M12 2v4.1l2-2 1.4 1.4-2 2H16v2h-2.6l2 2-1.4 1.4-2-2V12h-2v2.1l-2-2-1.4 1.4 2 2H8v-2h2.6l-2-2 1.4-1.4 2 2V6.1l-2 2L8.6 6.7l2-2V2h1.4ZM12 14v8h-1.4v-8H12Z"
    />
  ),
  shield: (
    <path
      fill="currentColor"
      d="M12 2 5 5v6c0 4.4 3 8.5 7 9 4-.5 7-4.6 7-9V5l-7-3Zm0 2.2 4.6 2V11c0 3.1-2.1 6-4.6 6.5-2.5-.5-4.6-3.4-4.6-6.5V6.2L12 4.2Zm-1 4.8 1.4 1.4 3-3 1 1-3 3-2.4 2.4-2-2 1-1 2 2Z"
    />
  ),
  star: (
    <path
      fill="currentColor"
      d="m12 3.2 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L12 3.2Z"
    />
  ),
  quote: (
    <path
      fill="currentColor"
      d="M7 8H4c.2-2.2 1.6-4 3.8-4.6V1.5C4.8 2.2 3 4.6 3 7.5V12h4V8Zm9 0h-3c.2-2.2 1.6-4 3.8-4.6V1.5c-2.9.7-4.7 3.1-4.7 6V12h4V8Z"
    />
  ),
  arrow: (
    <path
      fill="currentColor"
      d="M13.2 16.8 9.6 13H4v-2h5.6l3.6-3.8 1.4 1.4-4.2 4.4 4.2 4.4-1.4 1.4Z"
    />
  ),
}

export default function BrandIcon({ name, size = 24, className = '' }: BrandIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths[name]}
    </svg>
  )
}

export type { BrandIconName }
