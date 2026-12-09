import Image from 'next/image'
import Link from 'next/link'
import type { Img } from '@/lib/types'
import { Reveal, SplitText } from './motion'

export function CtaBand({ image }: { image?: Img }) {
  return (
    <section className="container-x py-3">
      <div className="tray grid bg-sun-400 lg:grid-cols-[1.25fr_1fr]">
        <div aria-hidden className="adire absolute inset-0 opacity-70" />
        <div className="relative px-7 py-14 sm:px-14 sm:py-20">
          <Reveal as="p" className="eyebrow !text-leaf-900">Distributors &amp; wholesale</Reveal>
          <SplitText as="h2" className="mt-4 text-[clamp(44px,6vw,84px)] font-semibold leading-[0.95]" text="Put HSM on your shelves" accent={['shelves']} />
          <Reveal delay={250}>
            <p className="mt-6 max-w-lg text-lg text-leaf-950/80">
              Supermarket, kiosk, hotel or distribution business: we will set you up with fresh stock, trade pricing and delivery across Abuja.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/distributors" className="btn-green">Become a distributor →</Link>
              <Link href="/distributors?type=wholesale" className="btn border-[1.5px] border-leaf-950 text-leaf-950 hover:bg-leaf-950 hover:text-sun-300">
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
