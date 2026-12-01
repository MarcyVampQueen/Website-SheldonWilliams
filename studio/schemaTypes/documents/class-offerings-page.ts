import {defineField, defineType} from 'sanity'

export const classOfferingsPage = defineType({
  name: 'classOfferingsPage',
  title: 'Class Offerings Page',
  type: 'document',
  fields: [
    defineField({name: 'seo', type: 'seoFields', validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'subtitle', type: 'text', rows: 2}),
    defineField({name: 'intro', type: 'text', rows: 6}),
    defineField({name: 'scheduleHeading', type: 'string'}),
    defineField({name: 'scheduleUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'trialOfferLabel', type: 'string'}),
    defineField({name: 'trialOfferUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'locationLabel', type: 'string'}),
    defineField({name: 'locationUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'packsHeading', type: 'string'}),
    defineField({name: 'packNote', type: 'text', rows: 3}),
  ],
})
