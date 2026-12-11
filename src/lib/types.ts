export type Img = {
  src: string
  alt: string
  width: number
  height: number
  /** True when the picture is illustrative (not an HSM photo). */
  illustrative?: boolean
}

export type Category = {
  slug: string
  title: string
  description: string
}

export type Product = {
  slug: string
  name: string
  category: string // category slug
  tagline: string
  description: string
  packSizes: string[]
  nafdacNumber?: string
  ingredients: string[]
  varieties?: string[]
  images: Img[]
  featured?: boolean
  /** Tile colours for this product, taken from its pack. */
  tone?: { bg: string; ink: string }
}

export type Slide = {
  eyebrow: string
  title: string
  text: string
  cta: { label: string; href: string }
  image: Img
  /** Optional portrait crop shown on phones (art direction). */
  mobileImage?: Img
}

export type Post = {
  slug: string
  title: string
  excerpt: string
  publishedAt: string
  body: string[]
  image?: Img
}

export type Settings = {
  companyName: string
  slogan: string
  founded: string
  rcNumber: string
  office: { label: string; address: string; phones: string[]; email: string }
  factory: { label: string; address: string; phones: string[]; email: string }
  purpose: string
  mission: string
  vision: string
  directors: string[]
  shareholders: string[]
  managers: { role: string; name: string; phone: string; email: string }[]
  social: { label: string; href: string }[]
}
