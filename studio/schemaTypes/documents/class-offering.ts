import {defineField, defineType} from 'sanity'

export const classOffering = defineType({
  name: 'classOffering',
  title: 'Class Offering',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'schedule', type: 'string'}),
    defineField({name: 'subtitle', type: 'string'}),
    defineField({name: 'description', type: 'text', rows: 8, validation: (rule) => rule.required()}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
    defineField({name: 'sortOrder', type: 'number', initialValue: 100}),
  ],
  preview: {select: {title: 'title', subtitle: 'schedule'}},
})
