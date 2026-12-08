import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/ProductCard'
import { CtaBand } from '@/components/CtaBand'
import { getCategories, getProduct, getProducts } from '@/lib/content'
import { siteUrl } from '@/lib/site'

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
      <div className="container-x pt-8">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/75">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="hover:text-leaf-700">Home</Link> /</li>
            <li><Link href="/products" className="hover:text-leaf-700">Products</Link> /</li>
            {category && <li><Link href={`/products?category=${category.slug}`} className="hover:text-leaf-700">{category.title}</Link> /</li>}
            <li aria-current="page" className="font-semibold text-leaf-800">{product.name}</li>
          </ol>
        </nav>
      </div>
      <section className="container-x grid gap-12 py-10 lg:grid-cols-2 lg:py-14">
        <div className="space-y-4">
          {hero && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sun-100 shadow-xl">
              <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-4">
              {gallery.map((g) => (
                <div key={g.src} className="relative aspect-square overflow-hidden rounded-2xl bg-sun-100">
                  <Image src={g.src} alt={g.alt} fill sizes="200px" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {category && <p className="eyebrow">{category.title}</p>}
          <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-2 font-script text-3xl text-malt-dark">{product.tagline}</p>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{product.description}</p>

          <div className="mt-8 space-y-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-leaf-900/5 sm:p-8">
            <div>
              <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-leaf-700">{product.varieties ? 'Range' : 'Pack sizes'}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {(product.varieties ?? product.packSizes).map((s) => (
                  <li key={s} className="rounded-full bg-sun-100 px-4 py-2 font-display text-lg font-semibold text-leaf-900">{s}</li>
                ))}
              </ul>
            </div>
            {product.ingredients.length > 0 && (
              <div>
                <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-leaf-700">Ingredients</h2>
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
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/distributors?type=wholesale&product=${product.slug}`} className="btn-primary">Order in bulk</Link>
            <Link href="/distributors" className="btn-green">Become a distributor</Link>
          </div>
        </div>
      </section>

      <section className="container-x pb-10">
        <h2 className="text-3xl font-semibold">You may also like</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <ProductCard key={p.slug} product={p} categoryTitle={categories.find((c) => c.slug === p.category)?.title} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
