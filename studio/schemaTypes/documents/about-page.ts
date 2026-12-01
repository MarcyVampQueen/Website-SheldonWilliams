import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Sheldon',
  type: 'document',
  fields: [
    defineField({name: 'seo', type: 'seoFields', validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', type: 'text', rows: 5}),
    defineField({name: 'introFollowup', type: 'text', rows: 4}),
    defineField({
      name: 'portraitImage',
      title: 'Portrait Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'portraitAlt', type: 'string'}),
    defineField({name: 'storyHeading', type: 'string'}),
    defineField({name: 'storyBody', type: 'text', rows: 10}),
    defineField({name: 'credentialsHeading', type: 'string'}),
    defineField({name: 'credentialsIntro', type: 'text', rows: 5}),
    defineField({
      name: 'experienceAreas',
      type: 'array',
      of: [defineArrayMember({type: 'object', fields: [
        defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'body', type: 'text', rows: 5, validation: (rule) => rule.required()}),
      ]})],
    }),
    defineField({name: 'philosophyHeading', type: 'string'}),
    defineField({
      name: 'principles',
      type: 'array',
      of: [defineArrayMember({type: 'object', fields: [
        defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'body', type: 'text', rows: 4, validation: (rule) => rule.required()}),
      ]})],
    }),
    defineField({name: 'closingHeading', type: 'string'}),
    defineField({name: 'closingText', type: 'text', rows: 6}),
    defineField({name: 'signoff', type: 'string'}),
    defineField({name: 'ctaLabel', title: 'Button Text', type: 'string'}),
    defineField({name: 'ctaUrl', title: 'Button URL', type: 'string'}),
  ],
})
