import {defineArrayMember, defineField, defineType} from 'sanity'

export const introSessionPage = defineType({
  name: 'introSessionPage',
  title: 'Intro Session Page',
  type: 'document',
  fields: [
    defineField({name: 'seo', type: 'seoFields', validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'sessionName', type: 'string'}),
    defineField({name: 'intro', type: 'text', rows: 5}),
    defineField({name: 'bookingLabel', title: 'Booking Button Text', type: 'string'}),
    defineField({
      name: 'bookingUrl',
      title: 'Booking Button URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({name: 'intakeHeading', type: 'string'}),
    defineField({name: 'intakeIntro', type: 'text', rows: 5}),
    defineField({
      name: 'intakePoints',
      type: 'array',
      of: [defineArrayMember({type: 'object', fields: [
        defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'body', type: 'text', rows: 3, validation: (rule) => rule.required()}),
      ]})],
    }),
    defineField({name: 'assessmentNote', type: 'text', rows: 4}),
    defineField({name: 'nextEyebrow', title: 'Next Section Eyebrow', type: 'string'}),
    defineField({name: 'nextHeading', type: 'string'}),
    defineField({name: 'nextText', type: 'text', rows: 4}),
    defineField({name: 'nextBookingLabel', title: 'Next Booking Button Text', type: 'string'}),
    defineField({name: 'nextBookingUrl', title: 'Next Booking Button URL', type: 'string'}),
    defineField({name: 'aboutLabel', title: 'About Button Text', type: 'string'}),
    defineField({name: 'aboutUrl', title: 'About Button URL', type: 'string'}),
  ],
})
