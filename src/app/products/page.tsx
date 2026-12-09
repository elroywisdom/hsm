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
      <PageHero tone="paper"
        accent={['confectionery']}
        eyebrow="Our products"
        title="Biscuits, bread and confectionery"
        text="Browse the full HSM range with trade pack sizes, ingredients and NAFDAC registration numbers."
      />
      <section className="container-x mt-6 lg:mt-12">
        <div className="tray bg-paper px-4 py-10 sm:px-10 sm:py-14">
        <h2 className="sr-only">All HSM products</h2>
        <Suspense
          fallback={
            <>
              <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
                {[{ slug: 'all', title: 'All products' }, ...categories].map((c) => (
                  <button key={c.slug} role="tab" aria-selected={c.slug === 'all'} className={`rounded-full px-5 py-2.5 text-sm font-bold transition duration-300 ${c.slug === 'all' ? 'bg-leaf-800 text-white shadow-md' : 'bg-leaf-100 text-leaf-800'}`}>
                    {c.title} <span className={c.slug === 'all' ? 'text-sun-300' : 'text-ink/60'}>{c.slug === 'all' ? cards.length : cards.filter((x) => x.category === c.slug).length}</span>
                  </button>
                ))}
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((c) => <div key={c.slug} data-category={c.category} className="animate-[fadeUp_.6s_var(--ease-out-expo)_both]">{c.node}</div>)}
              </div>
            </>
          }
        >
          <ProductGrid categories={categories} cards={cards} />
        </Suspense>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
