import {defineField, defineType} from 'sanity'

export const freeResource = defineType({
  name: 'freeResource',
  title: 'Free Reset Resource',
  type: 'document',
  fields: [
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'description', type: 'text', rows: 4}),
    defineField({name: 'videoUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'pdfUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'ctaLabel', type: 'string'}),
    defineField({name: 'ctaUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['http', 'https']})}),
    defineField({name: 'imageAlt', type: 'string'}),
  ],
})
