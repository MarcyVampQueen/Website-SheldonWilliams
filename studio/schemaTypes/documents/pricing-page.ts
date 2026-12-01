import {defineArrayMember, defineField, defineType} from 'sanity'

export const pricingPage = defineType({
  name: 'pricingPage',
  title: 'Pricing Page',
  type: 'document',
  fields: [
    defineField({name: 'seo', type: 'seoFields', validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'packageNote', type: 'text', rows: 4}),
    defineField({name: 'sessionHeading', type: 'string'}),
    defineField({name: 'sessionText', type: 'text', rows: 5}),
    defineField({name: 'sessionPoints', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'bookingLabel', type: 'string'}),
    defineField({name: 'bookingUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
  ],
})
