import {defineField, defineType} from 'sanity'

export const pricingOption = defineType({
  name: 'pricingOption',
  title: 'Pricing Option',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {list: [
        {title: 'Class', value: 'class'},
        {title: 'Personal training', value: 'personalTraining'},
        {title: 'Program design', value: 'programDesign'},
      ]},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'displayLabel', type: 'string'}),
    defineField({name: 'price', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'priceNote', type: 'string'}),
    defineField({name: 'description', type: 'text', rows: 4}),
    defineField({name: 'bestFor', type: 'text', rows: 4}),
    defineField({name: 'promoLabel', type: 'string'}),
    defineField({name: 'ctaLabel', title: 'Button Text', type: 'string'}),
    defineField({name: 'ctaUrl', title: 'Button URL', type: 'string'}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
    defineField({name: 'sortOrder', type: 'number', initialValue: 100}),
  ],
  preview: {select: {title: 'title', subtitle: 'type'}},
})
