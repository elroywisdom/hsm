/**
 * Pushes the starter content (from the website's src/content/seed.ts) and
 * photos into Sanity. Run once after creating the project:
 *   npm run seed
 */
import { createReadStream } from 'node:fs'
import { basename, resolve } from 'node:path'
import { getCliClient } from 'sanity/cli'
import { categories, products, settings, slides } from '../../src/content/seed'

const client = getCliClient({ apiVersion: '2026-11-01' })
const publicDir = resolve(process.cwd(), '../public')

const uploaded = new Map<string, string>()
async function upload(src: string, alt: string) {
  if (!uploaded.has(src)) {
    const asset = await client.assets.upload('image', createReadStream(resolve(publicDir, `.${src}`)), { filename: basename(src) })
    uploaded.set(src, asset._id)
  }
  return { _type: 'image', alt, asset: { _type: 'reference', _ref: uploaded.get(src)! } }
}

async function run() {
  const tx = client.transaction()
  tx.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    ...settings,
    managers: settings.managers.map((m, i) => ({ _key: `manager-${i}`, ...m })),
  })

  categories.forEach((c, i) =>
    tx.createOrReplace({ _id: `category-${c.slug}`, _type: 'category', title: c.title, slug: { _type: 'slug', current: c.slug }, description: c.description, order: i }),
  )

  for (const [i, p] of products.entries()) {
    const images = []
    for (const img of p.images) images.push({ ...(await upload(img.src, img.alt)), _key: basename(img.src) })
    tx.createOrReplace({
      _id: `product-${p.slug}`,
      _type: 'product',
      name: p.name,
      slug: { _type: 'slug', current: p.slug },
      category: { _type: 'reference', _ref: `category-${p.category}` },
      tagline: p.tagline,
      description: p.description,
      packSizes: p.packSizes,
      nafdacNumber: p.nafdacNumber,
      ingredients: p.ingredients,
      varieties: p.varieties,
      images,
      featured: p.featured ?? true,
      tileColor: p.tone?.bg,
      tileTextColor: p.tone?.ink,
      order: i,
    })
  }

  for (const [i, s] of slides.entries()) {
    tx.createOrReplace({ _id: `slide-${i + 1}`, _type: 'slide', eyebrow: s.eyebrow, title: s.title, text: s.text, cta: s.cta, image: await upload(s.image.src, s.image.alt), ...(s.mobileImage ? { mobileImage: await upload(s.mobileImage.src, s.mobileImage.alt) } : {}), order: i })
  }

  await tx.commit()
  console.log(`Seeded ${products.length} products, ${categories.length} categories, ${slides.length} slides and site settings.`)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
