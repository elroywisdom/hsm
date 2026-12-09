import type { CSSProperties, ElementType, ReactNode } from 'react'

/** Headline that rises in word by word when it scrolls into view. */
export function SplitText({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  accent,
}: {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Words (exact match) to set in the italic accent style. */
  accent?: string[]
}) {
  const words = text.split(' ')
  return (
    <Tag data-split className={className} style={{ '--d': delay } as CSSProperties} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span className={`w ${accent?.includes(w) ? 'accent font-display italic font-normal' : ''}`} style={{ '--i': i } as CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

/** Paragraph whose words light up as the reader scrolls through it. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ')
  return (
    <p data-words className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="w">
          {w}{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}

/** Fades and lifts children in on scroll. */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  variant,
  style,
  ...rest
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  variant?: 'up' | 'scale' | 'left' | 'right' | 'clip'
  style?: CSSProperties
} & Record<string, unknown>) {
  return (
    <Tag data-reveal={variant ?? ''} className={className} style={{ ...style, '--d': delay } as CSSProperties} {...rest}>
      {children}
    </Tag>
  )
}

/** Number that counts up when visible; renders the final value on the server. */
export function Counter({ value, suffix = '', from = 0, className }: { value: number; suffix?: string; from?: number; className?: string }) {
  return (
    <span data-count={value} data-from={from} data-suffix={suffix} className={className}>
      {value}
      {suffix}
    </span>
  )
}

/** Infinite ticker of short claims, separated by a small wheat mark. */
export function Ticker({ items, className = '', slow }: { items: string[]; className?: string; slow?: boolean }) {
  const row = [...items, ...items]
  return (
    <div className={`overflow-hidden ${className}`}>
      <span className="sr-only">{items.join(', ')}</span>
      <div aria-hidden className={`flex w-max items-center ${slow ? 'animate-marquee-slow' : 'animate-marquee'} hover:[animation-play-state:paused]`}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-6 px-6 whitespace-nowrap">
            {t}
            <WheatMark className="size-4 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function WheatMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 24" className={className} fill="currentColor" aria-hidden>
      <rect x="9.3" y="3" width="1.4" height="21" rx=".7" />
      {[4, 9, 14].map((y) => (
        <g key={y}>
          <ellipse cx="6.5" cy={y + 1} rx="2.2" ry="4" transform={`rotate(-28 6.5 ${y + 1})`} />
          <ellipse cx="13.5" cy={y + 1} rx="2.2" ry="4" transform={`rotate(28 13.5 ${y + 1})`} />
        </g>
      ))}
      <ellipse cx="10" cy="2.6" rx="1.8" ry="3" />
    </svg>
  )
}
