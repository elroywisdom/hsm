import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/ProductCard'
import { CtaBand } from '@/components/CtaBand'
import { getCategories, getProduct, getProducts } from '@/lib/content'
import { siteUrl } from '@/lib/site'
import type { CSSProperties } from 'react'
import { Reveal, SplitText, WheatMark } from '@/components/motion'

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: PageProps<'/products/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params
  const p = await getProduct(slug)
  if (!p) return {}
  return {
    title: p.name,
    description: `${p.name}: ${p.tagline}. ${p.packSizes.join(', ')}.${p.nafdacNumber ? ` NAFDAC ${p.nafdacNumber}.` : ''} Made in Abuja by HSM International.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { images: p.images[0] ? [{ url: p.images[0].src, alt: p.images[0].alt }] : undefined },
  }
}

export default async function ProductPage(props: PageProps<'/products/[slug]'>) {
  const { slug } = await props.params
  const [product, products, categories] = await Promise.all([getProduct(slug), getProducts(), getCategories()])
  if (!product) notFound()
  const category = categories.find((c) => c.slug === product.category)
  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3)
  const more = related.length ? related : products.filter((p) => p.slug !== product.slug).slice(0, 3)
  const [hero, ...gallery] = product.images
  const tone = product.tone ?? { bg: '#fffcf5', ink: '#0a2e1e' }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((i) => (i.src.startsWith('http') ? i.src : `${siteUrl}${i.src}`)),
    brand: { '@type': 'Brand', name: 'HSM' },
    manufacturer: { '@type': 'Organization', name: 'HSM International Limited' },
    category: category?.title,
    ...(product.nafdacNumber ? { identifier: `NAFDAC ${product.nafdacNumber}` } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x pt-6">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/75">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="hover:text-leaf-700">Home</Link> /</li>
            <li><Link href="/products" className="hover:text-leaf-700">Products</Link> /</li>
            {category && <li><Link href={`/products?category=${category.slug}`} className="hover:text-leaf-700">{category.title}</Link> /</li>}
            <li aria-current="page" className="font-semibold text-leaf-800">{product.name}</li>
          </ol>
        </nav>
      </div>
      <section className="container-x mt-4">
        <div style={{ '--bg': tone.bg, '--ink': tone.ink } as CSSProperties} className="tray grid gap-8 bg-(--bg) p-3 text-(--ink) sm:p-4 lg:grid-cols-[1.05fr_1fr]">
        <div aria-hidden className="adire absolute inset-0 opacity-50" />
        <div className="relative space-y-3">
          {hero && (
            <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-white/30">
              <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </Reveal>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {gallery.map((g) => (
                <div key={g.src} className="relative aspect-square overflow-hidden rounded-[20px] bg-white/30">
                  <Image src={g.src} alt={g.alt} fill sizes="200px" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="relative flex flex-col justify-center px-4 pb-6 pt-2 sm:px-8 lg:py-10">
          {category && (
            <Reveal as="p" className="eyebrow !text-(--ink)">
              <WheatMark className="size-4" /> {category.title}
            </Reveal>
          )}
          <SplitText as="h1" className="mt-3 text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.95] !text-(--ink)" text={product.name} />
          <Reveal delay={250}>
            <p className="mt-3 font-script text-4xl opacity-90">{product.tagline}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-85">{product.description}</p>
          </Reveal>

          <Reveal delay={350} className="mt-8 space-y-6 rounded-[24px] bg-paper p-6 text-ink sm:p-7">
            <div>
              <h2 className="font-sans text-sm font-bold text-leaf-700">{product.varieties ? 'The range' : 'Pack sizes'}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {(product.varieties ?? product.packSizes).map((s) => (
                  <li key={s} className="rounded-full px-4 py-2 font-display text-lg font-semibold" style={{ background: tone.bg, color: tone.ink }}>{s}</li>
                ))}
              </ul>
            </div>
            {product.ingredients.length > 0 && (
              <div>
                <h2 className="font-sans text-sm font-bold text-leaf-700">Ingredients</h2>
                <p className="mt-2 leading-relaxed text-ink/80">{product.ingredients.join(', ')}.</p>
              </div>
            )}
            {product.nafdacNumber && (
              <div className="flex items-center gap-3 rounded-2xl bg-leaf-100 px-4 py-3">
                <span className="grid size-9 place-items-center rounded-full bg-leaf-700 text-sm font-bold text-white">✓</span>
                <p className="text-sm">
                  <span className="font-bold text-leaf-900">NAFDAC registration number</span>
                  <br />
                  <span className="font-mono text-leaf-800">{product.nafdacNumber}</span>
                </p>
              </div>
            )}
          </Reveal>

          <Reveal delay={450} className="mt-7 flex flex-wrap gap-3">
            <Link href={`/distributors?type=wholesale&product=${product.slug}`} className="btn-primary">Order in bulk</Link>
            <Link href="/distributors" className="btn border-[1.5px] border-current text-(--ink) hover:bg-(--ink) hover:text-(--bg)">Become a distributor</Link>
          </Reveal>
        </div>
        </div>
      </section>

      <section className="container-x pb-6 pt-20">
        <SplitText as="h2" className="text-[clamp(36px,4vw,56px)] font-semibold" text="You may also like" accent={['like']} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p, i) => (
            <Reveal key={p.slug} delay={i * 110} className="h-full">
              <ProductCard product={p} categoryTitle={categories.find((c) => c.slug === p.category)?.title} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
