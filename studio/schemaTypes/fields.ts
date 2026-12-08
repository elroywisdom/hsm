import { defineField } from 'sanity'

export const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Description (for Google and screen readers)',
        type: 'string',
        validation: (r) => r.required(),
      }),
    ],
  })

export const order = defineField({ name: 'order', title: 'Display order', type: 'number', description: 'Lower numbers show first.' })
