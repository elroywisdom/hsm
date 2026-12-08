import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHero } from '@/components/PageHero'
import { ProductCard } from '@/components/ProductCard'
import { ProductGrid } from '@/components/ProductGrid'
import { CtaBand } from '@/components/CtaBand'
import { getCategories, getProducts } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Our products',
  description: 'HSM Malted Milk Biscuits, Milk & Sweet Bread, Multi Cereal, Choco Chips and Whole Wheat bread, plus confectionery. Pack sizes, ingredients and NAFDAC numbers.',
  alternates: { canonical: '/products' },
}

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  const catTitle = Object.fromEntries(categories.map((c) => [c.slug, c.title]))
  const cards = products.map((p) => ({ slug: p.slug, category: p.category, node: <ProductCard product={p} categoryTitle={catTitle[p.category]} /> }))

  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="Biscuits, bread and confectionery"
        text="Browse the full HSM range with trade pack sizes, ingredients and NAFDAC registration numbers."
      />
      <section className="container-x py-14">
        <Suspense
          fallback={
            <div className="mt-[68px] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((c) => <div key={c.slug}>{c.node}</div>)}
            </div>
          }
        >
          <ProductGrid categories={categories} cards={cards} />
        </Suspense>
      </section>
      <CtaBand />
    </>
  )
}
