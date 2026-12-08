'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import type { ReactNode } from 'react'
import type { Category } from '@/lib/types'

/** Category filter chips. Cards are rendered on the server and passed in. */
export function ProductGrid({ categories, cards }: { categories: Category[]; cards: { slug: string; category: string; node: ReactNode }[] }) {
  const params = useSearchParams()
  const router = useRouter()
  const active = params.get('category') ?? 'all'
  const shown = active === 'all' ? cards : cards.filter((c) => c.category === active)

  const set = (slug: string) => {
    const url = slug === 'all' ? '/products' : `/products?category=${slug}`
    router.replace(url, { scroll: false })
  }

  const chips = [{ slug: 'all', title: 'All products' }, ...categories]
  return (
    <>
      <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {chips.map((c) => {
          const count = c.slug === 'all' ? cards.length : cards.filter((x) => x.category === c.slug).length
          const on = active === c.slug
          return (
            <button
              key={c.slug}
              role="tab"
              aria-selected={on}
              onClick={() => set(c.slug)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${on ? 'bg-leaf-700 text-white shadow-md' : 'bg-white text-leaf-800 ring-1 ring-leaf-900/10 hover:ring-leaf-700'}`}
            >
              {c.title} <span className={on ? 'text-sun-300' : 'text-ink/60'}>{count}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <div key={c.slug}>{c.node}</div>
        ))}
      </div>
    </>
  )
}
