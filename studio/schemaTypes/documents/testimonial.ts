import {defineField, defineType} from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({name: 'slug', type: 'slug', options: {source: 'author', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'quote', type: 'text', rows: 10, validation: (rule) => rule.required()}),
    defineField({
      name: 'homePageQuote',
      title: 'Home Page Quote',
      type: 'text',
      rows: 2,
      description: 'Optional short excerpt shown in the home page booking section.',
    }),
    defineField({name: 'author', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'relationship', type: 'string'}),
    defineField({name: 'sortOrder', type: 'number', initialValue: 100}),
  ],
  preview: {select: {title: 'author', subtitle: 'quote'}},
})
