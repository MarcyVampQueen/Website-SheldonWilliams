import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'siteName', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'logoPath', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'logoAlt', title: 'Logo alternative text', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'bookingUrl', type: 'url', validation: (rule) => rule.required().uri({scheme: ['https']})}),
    defineField({name: 'bookingLabel', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'email', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'phone', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'address', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'mapUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'footerCopyright', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'contactLogoPath', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [{type: 'object', fields: [
        defineField({name: 'platform', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'url', type: 'url', validation: (rule) => rule.required().uri({scheme: ['https']})}),
      ]}],
    }),
  ],
  preview: {select: {title: 'siteName'}},
})
