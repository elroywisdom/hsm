import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2026-11-01',
}

export const isSanityConfigured = Boolean(sanityConfig.projectId)

export const sanity = isSanityConfigured
  ? createClient({ ...sanityConfig, useCdn: true, perspective: 'published' })
  : null

/** Write client, used server-side only to store form enquiries in Sanity. */
export const sanityWrite =
  isSanityConfigured && process.env.SANITY_WRITE_TOKEN
    ? createClient({ ...sanityConfig, useCdn: false, token: process.env.SANITY_WRITE_TOKEN })
    : null

const builder = isSanityConfigured ? createImageUrlBuilder(sanityConfig) : null

type SanityImage = {
  asset?: { _ref?: string; _id?: string; metadata?: { dimensions?: { width: number; height: number } } }
  alt?: string
}

export function sanityImg(image: SanityImage | undefined, fallbackAlt: string) {
  if (!builder || !image?.asset) return undefined
  const dims = image.asset.metadata?.dimensions
  return {
    src: builder.image(image).auto('format').width(1600).url(),
    alt: image.alt || fallbackAlt,
    width: dims?.width ?? 1600,
    height: dims?.height ?? 1200,
  }
}
