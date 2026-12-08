import { defineField, defineType } from 'sanity'

const location = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      defineField({ name: 'label', type: 'string' }),
      defineField({ name: 'address', type: 'text', rows: 2 }),
      defineField({ name: 'phones', type: 'array', of: [{ type: 'string' }] }),
      defineField({ name: 'email', type: 'string' }),
    ],
  })

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'companyName', type: 'string' }),
    defineField({ name: 'slogan', type: 'string' }),
    defineField({ name: 'founded', title: 'Year founded', type: 'string' }),
    defineField({ name: 'rcNumber', title: 'RC number', type: 'string' }),
    defineField({ name: 'mission', title: 'Mission statement', type: 'text', rows: 4 }),
    location('office', 'Head office'),
    location('factory', 'Factory'),
    defineField({
      name: 'social',
      title: 'Social media links',
      type: 'array',
      of: [{ type: 'object', fields: [defineField({ name: 'label', type: 'string' }), defineField({ name: 'href', title: 'URL', type: 'url' })] }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
