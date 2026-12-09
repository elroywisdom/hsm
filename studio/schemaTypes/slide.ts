import { defineField, defineType } from 'sanity'
import { imageWithAlt, order } from './fields'

export const slide = defineType({
  name: 'slide',
  title: 'Slider image',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Small label', type: 'string' }),
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'text', type: 'text', rows: 3 }),
    defineField({
      name: 'cta',
      title: 'Button',
      type: 'object',
      fields: [
        defineField({ name: 'label', type: 'string' }),
        defineField({ name: 'href', title: 'Link', type: 'string', description: 'e.g. /products' }),
      ],
    }),
    { ...imageWithAlt('image', 'Background photo'), validation: (r) => r.required() },
    { ...imageWithAlt('mobileImage', 'Phone photo (optional)'), description: 'A tall, portrait crop used on phones. Leave empty to use the background photo.' },
    order,
  ],
  preview: { select: { title: 'title', subtitle: 'eyebrow', media: 'image' } },
})
