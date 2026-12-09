import Image from 'next/image'
import Link from 'next/link'
import type { Img } from '@/lib/types'
import { Reveal, SplitText } from './motion'

export function CtaBand({ image }: { image?: Img }) {
  return (
    <section className="container-x pb-3 pt-6 lg:pb-5 lg:pt-12">
      <div className="tray grid bg-leaf-900 text-cream lg:grid-cols-[1.25fr_1fr]">
        <div aria-hidden className="adire absolute inset-0 opacity-25 invert" />
        <div className="relative px-7 py-14 sm:px-14 sm:py-20">
          <Reveal as="p" className="eyebrow !text-sun-300">Distributors &amp; wholesale</Reveal>
          <SplitText as="h2" className="mt-4 text-[clamp(44px,6vw,84px)] font-semibold leading-[0.95] !text-cream" text="Put HSM on your shelves" accent={['shelves']} />
          <Reveal delay={250}>
            <p className="mt-6 max-w-lg text-lg text-cream/75">
              Supermarket, kiosk, hotel or distribution business: we will set you up with fresh stock, trade pricing and delivery across Abuja.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/distributors" className="btn-primary">Become a distributor →</Link>
              <Link href="/distributors?type=wholesale" className="btn border-[1.5px] border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-leaf-950">
                Place a wholesale order
              </Link>
            </div>
          </Reveal>
        </div>
        {image && (
          <div className="relative hidden min-h-[360px] p-3 lg:block">
            <Reveal variant="clip" className="relative h-full overflow-hidden rounded-[26px]">
              <Image src={image.src} alt={image.alt} fill sizes="40vw" className="object-cover" />
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
