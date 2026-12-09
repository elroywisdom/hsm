import { cacheLife, cacheTag } from 'next/cache'
import * as seed from '@/content/seed'
import type { Category, Img, Post, Product, Settings, Slide } from './types'
import { sanity, sanityImg } from './sanity'

/**
 * All site content goes through these functions. When Sanity is connected
 * they read from the CMS (cached, and refreshed instantly by the
 * /api/revalidate webhook); otherwise they return the seed content.
 */

const IMG = `{alt, asset->{_id, metadata{dimensions{width, height}}}}`

type RawProduct = Omit<Product, 'images' | 'category'> & {
  category?: string
  images?: Parameters<typeof sanityImg>[0][]
}

function mapProduct(p: RawProduct): Product {
  const images = (p.images ?? [])
    .map((i) => sanityImg(i, p.name))
    .filter(Boolean) as Img[]
  return {
    ...p,
    category: p.category ?? '',
    packSizes: p.packSizes ?? [],
    ingredients: p.ingredients ?? [],
    images: images.length ? images : seed.products.find((s) => s.slug === p.slug)?.images ?? [],
    tone: p.tone ?? seed.products.find((s) => s.slug === p.slug)?.tone,
  }
}

export async function getSettings(): Promise<Settings> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!sanity) return seed.settings
  const s = await sanity.fetch<Partial<Settings> | null>(`*[_type == "siteSettings"][0]`)
  return { ...seed.settings, ...(s ?? {}) }
}

export async function getCategories(): Promise<Category[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!sanity) return seed.categories
  const c = await sanity.fetch<Category[]>(
    `*[_type == "category"] | order(order asc){ "slug": slug.current, title, description }`,
  )
  return c.length ? c : seed.categories
}

export async function getProducts(): Promise<Product[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!sanity) return seed.products
  const p = await sanity.fetch<RawProduct[]>(
    `*[_type == "product"] | order(order asc){
      "slug": slug.current, name, "category": category->slug.current, tagline, description,
      packSizes, nafdacNumber, ingredients, varieties, featured, "tone": select(defined(tileColor) => {"bg": tileColor, "ink": coalesce(tileTextColor, "#0a2e1e")}), "images": images[]${IMG}
    }`,
  )
  return p.length ? p.map(mapProduct) : seed.products
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const all = await getProducts()
  return all.find((p) => p.slug === slug)
}

export async function getSlides(): Promise<Slide[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!sanity) return seed.slides
  const s = await sanity.fetch<(Omit<Slide, 'image' | 'mobileImage'> & { image?: Parameters<typeof sanityImg>[0]; mobileImage?: Parameters<typeof sanityImg>[0] })[]>(
    `*[_type == "slide"] | order(order asc){ eyebrow, title, text, cta, "image": image${IMG}, "mobileImage": mobileImage${IMG} }`,
  )
  if (!s.length) return seed.slides
  return s.map((x, i) => ({
    ...x,
    image: sanityImg(x.image, x.title) ?? seed.slides[i % seed.slides.length].image,
    mobileImage: x.mobileImage ? sanityImg(x.mobileImage, x.title) : undefined,
  }))
}

export async function getPosts(): Promise<Post[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!sanity) return seed.posts
  const p = await sanity.fetch<(Omit<Post, 'image' | 'body'> & { body?: string; image?: Parameters<typeof sanityImg>[0] })[]>(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
      "slug": slug.current, title, excerpt, publishedAt, body, "image": image${IMG}
    }`,
  )
  return p.map((x) => ({
    ...x,
    body: (x.body ?? '').split(/\n\s*\n/).filter(Boolean),
    image: sanityImg(x.image, x.title),
  }))
}

export const brandImages = seed.brandImages
