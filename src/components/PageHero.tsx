import type { ReactNode } from 'react'
import { Reveal, SplitText, WheatMark } from './motion'

export function PageHero({ eyebrow, title, text, accent, children, tone = 'sun' }: { eyebrow: string; title: string; text?: string; accent?: string[]; children?: ReactNode; tone?: 'sun' | 'leaf' | 'malt' }) {
  const bg = tone === 'leaf' ? 'bg-leaf-200' : tone === 'malt' ? 'bg-[#f4b25e]' : 'bg-sun-300'
  return (
    <section className="container-x mt-3">
      <div className={`tray ${bg} px-7 py-16 sm:px-14 sm:py-24`}>
        <div aria-hidden className="adire absolute inset-0 opacity-70" />
        <WheatMark className="absolute -right-6 -top-4 h-64 w-auto rotate-12 text-leaf-900/8 sm:h-96" />
        <div className="relative">
          <Reveal as="p" className="eyebrow !text-leaf-900">
            <WheatMark className="size-4" /> {eyebrow}
          </Reveal>
          <SplitText as="h1" className="mt-4 max-w-4xl text-[clamp(44px,7vw,100px)] font-semibold leading-[0.95]" text={title} accent={accent} />
          {text && (
            <Reveal delay={300}>
              <p className="mt-6 max-w-2xl text-lg text-leaf-950/80 sm:text-xl">{text}</p>
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
