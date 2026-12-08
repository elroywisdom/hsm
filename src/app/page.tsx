import Image from 'next/image'
import Link from 'next/link'
import { HeroSlider } from '@/components/HeroSlider'
import { ProductCard } from '@/components/ProductCard'
import { CtaBand } from '@/components/CtaBand'
import { brandImages, getCategories, getProducts, getSettings, getSlides } from '@/lib/content'
import { siteUrl } from '@/lib/site'

export default async function Home() {
  const [slides, products, categories, settings] = await Promise.all([getSlides(), getProducts(), getCategories(), getSettings()])
  const catTitle = Object.fromEntries(categories.map((c) => [c.slug, c.title]))
  const featured = products.filter((p) => p.featured).slice(0, 6)
  const biscuit = products.find((p) => p.slug === 'malted-milk-biscuits')
  const bi = biscuit && (biscuit.images.find((i) => i.width > i.height * 1.6) ?? biscuit.images[0])
  const bread = products.find((p) => p.slug === 'milk-and-sweet-bread')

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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <HeroSlider slides={slides} />

      {/* Marquee */}
      <div className="overflow-hidden border-y-4 border-sun-400 bg-leaf-700 py-4 text-white" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl">
          {[...products, ...products].map((p, i) => (
            <span key={i} className="flex items-center gap-10">
              {p.name.replace('HSM ', '')}
              <span className="text-sun-400">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Range */}
      <section className="container-x py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Our range</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Six product lines, one promise</h2>
            <p className="mt-4 max-w-xl text-lg text-ink/70">
              From our signature malted milk biscuits to fresh sliced bread and made-to-order confectionery, every HSM product is baked in Abuja and registered with NAFDAC.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link key={c.slug} href={`/products?category=${c.slug}`} className="rounded-full border-2 border-leaf-700 px-5 py-2 text-sm font-bold text-leaf-700 transition hover:bg-leaf-700 hover:text-white">
                {c.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} categoryTitle={catTitle[p.category]} />
          ))}
        </div>
      </section>

      {/* Biscuit spotlight */}
      {biscuit && bi && (
        <section className="relative overflow-hidden bg-malt/15">
          <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
            <div className="relative">
              <div aria-hidden className="absolute -inset-6 rotate-2 rounded-[2rem] bg-malt/30" />
              <Image src={bi.src} alt={bi.alt} width={bi.width} height={bi.height} sizes="(min-width:1024px) 50vw, 100vw" className="relative rounded-[1.5rem] shadow-2xl" />
            </div>
            <div>
              <p className="eyebrow text-malt-dark">Our signature biscuit</p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{biscuit.name}</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/75">{biscuit.description}</p>
              <dl className="mt-8 grid grid-cols-4 gap-3">
                {biscuit.packSizes.map((s) => (
                  <div key={s} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <dt className="sr-only">Pack size</dt>
                    <dd className="font-display text-2xl font-semibold text-leaf-800">{s}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/products/${biscuit.slug}`} className="btn-green mt-8">See ingredients and NAFDAC details</Link>
            </div>
          </div>
        </section>
      )}

      {/* Story + stats */}
      <section className="container-x grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">Since {settings.founded}</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Baked fresh in Abuja for over 30 years</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">{settings.mission}</p>
          <dl className="mt-10 grid grid-cols-2 gap-6">
            {[
              [settings.founded, 'Year we were founded'],
              ['6', 'Product lines'],
              ['100%', 'NAFDAC registered range'],
              ['In-house', 'Quality laboratory'],
            ].map(([v, l]) => (
              <div key={l} className="border-l-4 border-sun-400 pl-4">
                <dt className="text-sm text-ink/75">{l}</dt>
                <dd className="order-first font-display text-4xl font-semibold text-leaf-800">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="mt-10 inline-flex font-bold text-leaf-700 underline decoration-sun-400 decoration-4 underline-offset-8 hover:text-leaf-900">
            Read our story →
          </Link>
        </div>
        {bread && (
          <div className="relative order-1 lg:order-2">
            <Image src={bread.images[0].src} alt={bread.images[0].alt} width={bread.images[0].width} height={bread.images[0].height} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-square rounded-[2rem] object-cover shadow-2xl" />
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-leaf-800 px-6 py-4 text-white shadow-xl sm:-left-8">
              <p className="font-script text-3xl text-sun-300">{settings.slogan}</p>
              <p className="text-sm text-white/80">Fresh from our Durumi bakery</p>
            </div>
          </div>
        )}
      </section>

      {/* Quality */}
      <section className="relative isolate overflow-hidden bg-leaf-900 text-white">
        <Image src={brandImages.lab.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="container-x grid gap-10 py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-sun-300">Quality you can trust</p>
            <h2 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Checked in our own laboratory</h2>
          </div>
          <div className="space-y-6 text-lg text-white/85">
            <p>
              We run a state-of-the-art laboratory at our factory so every batch meets our standards before it leaves the bakery. Every product in our range is registered with NAFDAC.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {['Raw material checks', 'Batch testing', 'Hygienic production', 'NAFDAC registered'].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-base font-semibold backdrop-blur">
                  <span className="grid size-6 place-items-center rounded-full bg-sun-400 text-xs text-leaf-900">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/about#quality" className="btn-primary">Our quality promise</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
