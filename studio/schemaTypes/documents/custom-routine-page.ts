import {defineArrayMember, defineField, defineType} from 'sanity'

export const customRoutinePage = defineType({
  name: 'customRoutinePage',
  title: 'Custom Routine Page',
  type: 'document',
  fields: [
    defineField({name: 'seo', type: 'seoFields', validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', type: 'text', rows: 5}),
    defineField({name: 'includesLabel', type: 'string'}),
    defineField({name: 'includesHeading', type: 'string'}),
    defineField({name: 'includes', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'fitLabel', type: 'string'}),
    defineField({name: 'fitHeading', type: 'string'}),
    defineField({name: 'fitBody', type: 'text', rows: 6}),
    defineField({name: 'fitBodySecond', type: 'text', rows: 5}),
    defineField({name: 'closingLabel', type: 'string'}),
    defineField({name: 'closingHeading', type: 'string'}),
    defineField({name: 'closingText', type: 'text', rows: 5}),
    defineField({name: 'primaryCtaLabel', type: 'string'}),
    defineField({name: 'secondaryCtaLabel', type: 'string'}),
  ],
})
