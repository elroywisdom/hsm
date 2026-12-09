import { defineArrayMember, defineField, defineType } from 'sanity'
import { imageWithAlt, order } from './fields'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Product name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({ name: 'category', type: 'reference', to: [{ type: 'category' }], validation: (r) => r.required() }),
    defineField({ name: 'tagline', type: 'string', description: 'Short line under the name, e.g. "Baked with barley malt extract".' }),
    defineField({ name: 'description', type: 'text', rows: 4 }),
    defineField({ name: 'packSizes', title: 'Pack sizes', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'nafdacNumber', title: 'NAFDAC registration number', type: 'string' }),
    defineField({ name: 'ingredients', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'varieties', title: 'Varieties (confectionery only)', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({
      name: 'images',
      title: 'Photos',
      description: 'The first photo is used on product cards.',
      type: 'array',
      of: [{ ...imageWithAlt('image', 'Photo'), type: 'image' }],
    }),
    defineField({ name: 'tileColor', title: 'Tile colour', type: 'string', description: 'Background colour of this product\'s tile, as a hex code like #f4b25e.', validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/) }),
    defineField({ name: 'tileTextColor', title: 'Tile text colour', type: 'string', description: 'Hex code, e.g. #0b3d1f (dark) or #fdf6e3 (light).', validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/) }),
    defineField({ name: 'featured', title: 'Show on home page', type: 'boolean', initialValue: true }),
    order,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'nafdacNumber', media: 'images.0' } },
})
