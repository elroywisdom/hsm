import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { Product } from '@/lib/types'

export function ProductCard({ product, categoryTitle, size = 'md' }: { product: Product; categoryTitle?: string; size?: 'md' | 'lg' }) {
  const img = product.images[0]
  const tone = product.tone ?? { bg: '#fffcf5', ink: '#0a2e1e' }
  return (
    <Link
      href={`/products/${product.slug}`}
      data-tilt="5"
      style={{ '--bg': tone.bg, '--ink': tone.ink } as CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-(--bg) p-3 text-(--ink) ring-1 ring-leaf-900/12 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(11,59,38,.55)]"
    >
      <div className={`relative overflow-hidden rounded-[22px] ${size === 'lg' ? 'aspect-[5/4]' : 'aspect-[4/3]'}`}>
        {img && (
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 90vw"
            className="object-cover transition duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.07]"
          />
        )}
        {categoryTitle && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-leaf-900 backdrop-blur">
            {categoryTitle}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-[26px] font-semibold leading-[1.05] text-(--ink)">{product.name.replace(/^HSM /, '')}</h3>
        <p className="mt-1.5 text-[15px] opacity-80">{product.tagline}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <ul className="flex flex-wrap gap-1.5">
            {(product.varieties ? ['Made to order'] : product.packSizes).map((s) => (
              <li key={s} className="rounded-full border border-current/25 px-2.5 py-1 text-xs font-bold">
                {s}
              </li>
            ))}
          </ul>
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-(--ink) text-lg text-(--bg) transition-transform duration-500 ease-(--ease-spring) group-hover:-rotate-45 group-hover:scale-110">
            →
          </span>
        </div>
      </div>
    </Link>
  )
}
