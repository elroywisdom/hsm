import type { ReactNode } from 'react'
import { Reveal, SplitText, WheatMark } from './motion'

export function PageHero({ eyebrow, title, text, accent, children, tone = 'green' }: { eyebrow: string; title: string; text?: string; accent?: string[]; children?: ReactNode; tone?: 'green' | 'paper' }) {
  const dark = tone === 'green'
  return (
    <section className="container-x mt-3 lg:mt-5">
      <div className={`tray px-7 py-16 sm:px-14 sm:py-24 ${dark ? 'bg-leaf-900' : 'bg-paper ring-1 ring-leaf-900/10'}`}>
        <div aria-hidden className={`adire absolute inset-0 ${dark ? 'opacity-25 invert' : 'opacity-70'}`} />
        <WheatMark className={`absolute -right-6 -top-4 h-64 w-auto rotate-12 sm:h-96 ${dark ? 'text-sun-300/10' : 'text-leaf-900/8'}`} />
        <div className="relative">
          <Reveal as="p" className={`eyebrow ${dark ? '!text-sun-300' : '!text-malt'}`}>
            <WheatMark className="size-4" /> {eyebrow}
          </Reveal>
          <SplitText as="h1" className={`mt-4 max-w-4xl text-[clamp(44px,7vw,100px)] font-semibold leading-[0.95] ${dark ? '!text-cream' : ''}`} text={title} accent={accent} />
          {text && (
            <Reveal delay={300}>
              <p className={`mt-6 max-w-2xl text-lg sm:text-xl ${dark ? 'text-cream/80' : 'text-leaf-950/80'}`}>{text}</p>
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
