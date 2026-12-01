import {defineField, defineType} from 'sanity'

export const deskDecompressPage = defineType({
  name: 'deskDecompressPage',
  title: 'Desk Decompress Page',
  type: 'document',
  fields: [
    defineField({name: 'seo', type: 'seoFields', validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', type: 'text', rows: 4}),
    defineField({name: 'videoNote', type: 'string'}),
    defineField({name: 'videoAlt', type: 'string'}),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({name: 'sectionEyebrow', type: 'string'}),
    defineField({name: 'sectionHeading', type: 'string'}),
    defineField({name: 'sectionText', type: 'text', rows: 5}),
    defineField({name: 'watchLabel', title: 'Watch Button Text', type: 'string'}),
    defineField({name: 'purchaseLabel', title: 'Purchase Button Text', type: 'string'}),
    defineField({name: 'closingLabel', type: 'string'}),
    defineField({name: 'closingHeading', type: 'string'}),
    defineField({name: 'closingText', type: 'text', rows: 4}),
    defineField({name: 'priceText', type: 'string'}),
    defineField({name: 'primaryCtaLabel', title: 'Primary Button Text', type: 'string'}),
    defineField({name: 'secondaryCtaLabel', title: 'Secondary Button Text', type: 'string'}),
  ],
})
