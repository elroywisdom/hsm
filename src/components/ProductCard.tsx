import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/lib/types'

export function ProductCard({ product, categoryTitle }: { product: Product; categoryTitle?: string }) {
  const img = product.images[0]
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_rgba(11,61,31,.08),0_12px_32px_-16px_rgba(11,61,31,.25)] ring-1 ring-leaf-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(11,61,31,.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sun-100">
        {img && (
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
        )}
        {categoryTitle && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-leaf-800">{categoryTitle}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="mt-1 text-sm text-ink/70">{product.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.packSizes.map((s) => (
            <span key={s} className="rounded-full bg-leaf-100 px-2.5 py-1 text-xs font-semibold text-leaf-800">{s}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-6 text-sm font-bold text-leaf-700">
          {product.nafdacNumber ? <span className="text-xs font-medium text-ink/70">NAFDAC {product.nafdacNumber}</span> : <span />}
          <span className="transition group-hover:translate-x-1">View product →</span>
        </div>
      </div>
    </Link>
  )
}
