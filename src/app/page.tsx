import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { HeroSlider } from '@/components/HeroSlider'
import { ProductCard } from '@/components/ProductCard'
import { CtaBand } from '@/components/CtaBand'
import { Counter, Reveal, ScrollWords, SplitText, Ticker, WheatMark } from '@/components/motion'
import { brandImages, getCategories, getProducts, getSettings, getSlides } from '@/lib/content'
import { siteUrl } from '@/lib/site'

export default async function Home() {
  const [slides, products, categories, settings] = await Promise.all([getSlides(), getProducts(), getCategories(), getSettings()])
  const catTitle = Object.fromEntries(categories.map((c) => [c.slug, c.title]))
  const featured = products.filter((p) => p.featured).slice(0, 6)
  const biscuit = products.find((p) => p.slug === 'malted-milk-biscuits')
  const bi = biscuit && (biscuit.images.find((i) => i.width > i.height * 1.6) ?? biscuit.images[0])
  const bread = products.find((p) => p.slug === 'milk-and-sweet-bread')
  const pic = (slug: string) => products.find((p) => p.slug === slug)?.images[0]
  const years = 30 // shown as "30+"; avoids a request-time clock in a static page

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.companyName,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    slogan: settings.slogan,
    foundingDate: settings.founded,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House 10, B14 Street, Citec Estate, Mbora, Jabi Airport Road',
      addressLocality: 'Abuja',
      addressCountry: 'NG',
    },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: '+234-9-292081', contactType: 'customer service', email: settings.office.email },
      { '@type': 'ContactPoint', telephone: '+234-708-448-4139', contactType: 'sales', email: settings.factory.email },
    ],
  }

  const journey = [
    { n: '01', title: 'Good flour, honest recipes', text: 'Wheat flour, milk, malt and simple ingredients. Every recipe is registered with NAFDAC.', img: pic('whole-wheat-bread'), bg: '#fffcf5', ink: '#0a2e1e' },
    { n: '02', title: 'Baked fresh in Durumi', text: 'Our Abuja factory bakes every day, so bread reaches shelves soft and biscuits stay crisp.', img: slides.find((s) => s.cta.href === '/products')?.image, bg: '#0a2e1e', ink: '#efe7d6' },
    { n: '03', title: 'Checked in our own lab', text: 'Raw materials, dough and finished packs are tested in our in-house laboratory before anything ships.', img: brandImages.lab, bg: '#fffcf5', ink: '#0a2e1e' },
    { n: '04', title: 'On shelves across Abuja', text: 'Our distributors take HSM to supermarkets, kiosks, schools and hotels every morning.', img: slides[2]?.image, bg: '#11100d', ink: '#efe7d6' },
  ]

  const moments = [
    { title: 'School mornings', text: 'Soft slices for lunch boxes', img: pic('milk-and-sweet-bread'), r: '-2deg' },
    { title: 'Tea time', text: 'Malted milk biscuits and a hot cup', img: pic('choco-chips-bread'), r: '1.5deg' },
    { title: 'Owambe & events', text: 'Rolls, buns and pastries by the tray', img: pic('confectionery'), r: '-1deg' },
    { title: 'Your corner shop', text: 'Fresh stock, every morning', img: slides[2]?.image, r: '2deg' },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      {/* Full-bleed hero; it slides up under the floating nav (12px gap + 64px pill) */}
      <div className="-mt-[76px]">
        <HeroSlider slides={slides} />
      </div>

      {/* Product-name ticker */}
      <div className="py-8 text-leaf-800 sm:py-10">
        <Ticker className="font-display text-[clamp(28px,4vw,52px)] font-semibold" items={products.map((p) => p.name.replace('HSM ', ''))} />
      </div>

      {/* Statement */}
      <section className="container-x pb-20 pt-6 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <Reveal>
            <p className="eyebrow">
              <WheatMark className="size-4" /> Our story in one breath
            </p>
          </Reveal>
          <ScrollWords
            className="font-display text-[clamp(28px,3.8vw,54px)] font-medium leading-[1.12] tracking-tight text-leaf-900"
            text={`We have baked for Abuja since ${settings.founded}. Soft bread for school mornings, crisp malted biscuits for tea time and fresh rolls for every owambe. Made in Nigeria, checked in our own lab, and baked to one promise: enjoy the taste.`}
          />
        </div>
      </section>

      {/* Range */}
      <section id="range" className="container-x scroll-mt-28">
        <div className="tray bg-paper px-4 py-14 sm:px-10 sm:py-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Reveal as="p" className="eyebrow">
                <WheatMark className="size-4" /> The HSM range
              </Reveal>
              <SplitText as="h2" className="mt-4 max-w-2xl text-[clamp(40px,5.6vw,76px)] font-semibold leading-[0.98]" text="Six lines, one promise" accent={['promise']} />
            </div>
            <Reveal delay={200} className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link key={c.slug} href={`/products?category=${c.slug}`} className="rounded-full bg-leaf-100 px-5 py-2.5 text-sm font-bold text-leaf-800 transition duration-300 hover:-translate-y-0.5 hover:bg-leaf-800 hover:text-white">
                  {c.title}
                </Link>
              ))}
              <Link href="/products" className="rounded-full bg-sun-400 px-5 py-2.5 text-sm font-bold text-leaf-950 transition duration-300 hover:-translate-y-0.5">
                View all →
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 110} className="h-full">
                <ProductCard product={p} categoryTitle={catTitle[p.category]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Signature biscuit bento */}
      {biscuit && bi && (
        <section className="container-x mt-3 grid gap-3 lg:grid-cols-[1.05fr_1fr]">
          <Reveal variant="scale" className="tray bg-leaf-900 p-8 text-cream sm:p-12">
            <div aria-hidden className="adire absolute inset-0 opacity-25 invert" />
            <div className="relative">
              <p className="eyebrow !text-sun-300">Our signature biscuit</p>
              <h2 className="mt-4 text-[clamp(40px,5vw,68px)] font-semibold leading-[0.98] !text-cream">
                The biscuit Abuja <em className="accent">grew up</em> on
              </h2>
              <p className="mt-5 max-w-md text-lg text-cream/80">{biscuit.description}</p>
              <div className="mt-8 grid grid-cols-4 gap-2">
                {biscuit.packSizes.map((s, i) => (
                  <Reveal key={s} delay={i * 90} variant="scale" className="rounded-2xl bg-cream px-2 py-4 text-center text-leaf-900 shadow-sm">
                    <span className="font-display text-[clamp(22px,2.6vw,34px)] font-semibold">{s}</span>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 divide-y divide-cream/15 border-y border-cream/15">
                {[
                  ['Ingredients', biscuit.ingredients.join(', ') + '.'],
                  ['NAFDAC registration', biscuit.nafdacNumber ?? ''],
                  ['Baked with', 'Barley malt extract, for that warm malty crunch.'],
                ].map(([q, a]) => (
                  <details key={q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-[17px] font-bold">
                      {q}
                      <span className="grid size-8 place-items-center rounded-full bg-sun-400 text-sm text-leaf-950 transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 pr-10 text-cream/80">{a}</p>
                  </details>
                ))}
              </div>
              <Link href={`/products/${biscuit.slug}`} className="btn-primary mt-8">
                See the biscuit →
              </Link>
            </div>
          </Reveal>
          <Reveal variant="clip" className="tray relative min-h-[420px] bg-leaf-800">
            <Image src={pic('malted-milk-biscuits')?.src ?? bi.src} alt={biscuit.images[0].alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" data-parallax="0.04" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl bg-paper/90 p-4 backdrop-blur-md sm:right-auto">
              <span className="grid size-12 place-items-center rounded-full bg-leaf-800 text-white">✓</span>
              <p className="text-sm">
                <strong className="block text-leaf-900">Real HSM packs</strong>
                <span className="text-ink/70">165g Malted Milk Biscuits</span>
              </p>
            </div>
          </Reveal>
        </section>
      )}

      {/* Journey: stacking cards */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <Reveal as="p" className="eyebrow">
              <WheatMark className="size-4" /> From our ovens to your table
            </Reveal>
            <SplitText as="h2" className="mt-4 text-[clamp(40px,5vw,68px)] font-semibold leading-[0.98]" text="How every HSM loaf is made" accent={['made']} />
            <Reveal delay={200}>
              <p className="mt-6 max-w-md text-lg text-ink/75">Four steps, the same every day since {settings.founded}. Scroll to follow a loaf from our bakery to your shelf.</p>
              <Link href="/about#quality" className="btn-green mt-8">Our quality promise</Link>
            </Reveal>
          </div>
          <ol className="space-y-6">
            {journey.map((j, i) => (
              <li key={j.n} className="stack-card" style={{ '--i': i } as CSSProperties}>
                <article style={{ background: j.bg, color: j.ink }} className="tray grid min-h-[320px] gap-6 p-5 ring-1 ring-leaf-900/12 shadow-[0_-20px_40px_-30px_rgba(11,59,38,.5)] sm:grid-cols-[1fr_1.1fr] sm:p-6">
                  <div className="flex flex-col justify-between p-2 sm:p-4">
                    <span className="font-display text-7xl font-semibold opacity-30">{j.n}</span>
                    <div>
                      <h3 className="text-3xl font-semibold leading-tight" style={{ color: j.ink }}>{j.title}</h3>
                      <p className="mt-3 opacity-80">{j.text}</p>
                    </div>
                  </div>
                  {j.img && (
                    <div className="relative min-h-[220px] overflow-hidden rounded-[22px]">
                      <Image src={j.img.src} alt={j.img.alt} fill sizes="(min-width:1024px) 35vw, 90vw" className="object-cover" />
                    </div>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Numbers */}
      <section className="container-x">
        <div className="tray bg-ink px-6 py-16 text-white sm:px-12 sm:py-20">
          <div aria-hidden className="adire absolute inset-0 opacity-40 invert" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-end">
            <div>
              <p className="eyebrow !text-sun-300">
                <WheatMark className="size-4" /> Proudly Nigerian
              </p>
              <SplitText as="h2" className="mt-4 text-[clamp(40px,5vw,68px)] font-semibold leading-[0.98] !text-white" text="Made in Abuja, for Nigerian homes" accent={['Abuja,']} />
            </div>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { v: Number(settings.founded), from: 1960, suffix: '', l: 'Year founded' },
                { v: years, suffix: '+', l: 'Years of baking' },
                { v: 6, suffix: '', l: 'Product lines' },
                { v: 100, suffix: '%', l: 'NAFDAC registered' },
              ].map((s, i) => (
                <Reveal key={s.l} delay={i * 100} className="rounded-3xl bg-white/8 p-5 ring-1 ring-white/12 backdrop-blur">
                  <dt className="text-sm text-white/70">{s.l}</dt>
                  <dd className="order-first font-display text-[clamp(30px,3.2vw,46px)] font-semibold leading-none text-sun-300">
                    <Counter value={s.v} from={s.from} suffix={s.suffix} />
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
          <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {moments.map((m, i) => (
              <Reveal key={m.title} delay={i * 110}>
                <figure className="group rounded-[24px] bg-paper p-2.5 text-ink transition-transform duration-500 ease-(--ease-spring) hover:!rotate-0 hover:-translate-y-2" style={{ rotate: m.r }}>
                  {m.img && (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
                      <Image src={m.img.src} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                  )}
                  <figcaption className="px-2 pb-1 pt-3">
                    <strong className="block font-display text-xl text-leaf-900">{m.title}</strong>
                    <span className="text-sm text-ink/70">{m.text}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lab */}
      <section className="container-x mt-3 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
        <Reveal variant="clip" className="tray min-h-[440px]">
          <Image src={brandImages.lab.src} alt={brandImages.lab.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" data-parallax="0.04" />
        </Reveal>
        <Reveal variant="scale" className="tray flex flex-col justify-between bg-leaf-100 p-8 sm:p-12">
          <div>
            <p className="eyebrow">
              <WheatMark className="size-4" /> Quality you can trust
            </p>
            <h2 className="mt-4 text-[clamp(36px,4.4vw,60px)] font-semibold leading-[1]">
              Tested in our <em className="accent">own</em> laboratory
            </h2>
            <p className="mt-5 text-lg text-ink/75">We run a state-of-the-art laboratory at our factory so every batch meets our standards before it leaves the bakery.</p>
          </div>
          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {['Raw material checks', 'Batch testing', 'Hygienic production', 'NAFDAC registered'].map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 font-semibold text-leaf-900">
                <span className="grid size-7 place-items-center rounded-full bg-sun-400 text-xs text-leaf-950">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBand image={bread?.images[0]} />
    </>
  )
}
