import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes'

const singletons = new Set(['siteSettings'])

export default defineConfig({
  name: 'hsm',
  title: 'HSM International',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? 'REPLACE_WITH_PROJECT_ID',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('HSM website')
          .items([
            S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('product').title('Products'),
            S.documentTypeListItem('category').title('Categories'),
            S.documentTypeListItem('slide').title('Home page slider'),
            S.documentTypeListItem('post').title('News'),
            S.divider(),
            S.listItem()
              .title('Enquiries')
              .child(
                S.list()
                  .title('Enquiries')
                  .items([
                    S.listItem().title('New').child(S.documentList().title('New enquiries').filter('_type == "enquiry" && status == "new"').defaultOrdering([{ field: 'receivedAt', direction: 'desc' }])),
                    S.listItem().title('All').child(S.documentTypeList('enquiry').defaultOrdering([{ field: 'receivedAt', direction: 'desc' }])),
                  ]),
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    actions: (input, { schemaType }) =>
      singletons.has(schemaType) ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action)) : input,
  },
})
