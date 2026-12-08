import { defineField, defineType } from 'sanity'

/** Filled in automatically by the website forms. */
export const enquiry = defineType({
  name: 'enquiry',
  title: 'Enquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      type: 'string',
      options: { list: ['new', 'contacted', 'closed'], layout: 'radio' },
      initialValue: 'new',
    }),
    defineField({ name: 'title', type: 'string', readOnly: true }),
    defineField({
      name: 'enquiryType',
      title: 'Type',
      type: 'string',
      readOnly: true,
      options: { list: [{ title: 'Distributor', value: 'distributor' }, { title: 'Wholesale', value: 'wholesale' }, { title: 'Contact', value: 'contact' }] },
    }),
    defineField({ name: 'receivedAt', type: 'datetime', readOnly: true }),
    ...['name', 'company', 'phone', 'email', 'location', 'businessType', 'products', 'volume', 'subject'].map((n) => defineField({ name: n, type: 'string', readOnly: true })),
    defineField({ name: 'message', type: 'text', readOnly: true }),
    defineField({ name: 'notes', title: 'Internal notes', type: 'text' }),
  ],
  preview: { select: { title: 'title', subtitle: 'status' } },
})
