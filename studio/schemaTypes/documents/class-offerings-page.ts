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
    defineField({name: 'trialOfferLabel', title: 'Trial Offer Button Text', type: 'string'}),
    defineField({
      name: 'trialOfferUrl',
      title: 'Trial Offer Button URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({name: 'scheduleButtonText', title: 'Schedule Button Text', type: 'string'}),
    defineField({
      name: 'scheduleUrl',
      title: 'Schedule Button URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({name: 'scheduleEyebrow', title: 'Schedule Section Eyebrow', type: 'string'}),
    defineField({name: 'scheduleHeading', type: 'string'}),
    defineField({name: 'locationLabel', title: 'Location Name', type: 'string'}),
    defineField({
      name: 'locationUrl',
      title: 'Location URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({name: 'packsHeading', type: 'string'}),
    defineField({name: 'packNote', type: 'text', rows: 3}),
  ],
})
