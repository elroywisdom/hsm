import { defineField, defineType } from 'sanity'
import { imageWithAlt } from './fields'

export const post = defineType({
  name: 'post',
  title: 'News',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'publishedAt', title: 'Date', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'excerpt', title: 'Summary', type: 'text', rows: 2 }),
    imageWithAlt('image', 'Photo'),
    defineField({ name: 'body', title: 'Story', type: 'text', rows: 14, description: 'Leave a blank line between paragraphs.' }),
  ],
  orderings: [{ title: 'Newest', name: 'date', by: [{ field: 'publishedAt', direction: 'desc' }] }],
})
