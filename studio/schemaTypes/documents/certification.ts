import { defineType, defineField } from 'sanity';
import { ComponentIcon } from '@sanity/icons';

export default defineType({
  name: 'certification',
  title: 'Certification',
  type: 'document',
  icon: ComponentIcon,
  fields: [
    defineField({ name: 'title', title: 'Certificate name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'issuer', title: 'Issuing organization', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'displayOrder',
      title: 'Display order',
      type: 'number',
      description: '1 = first, 2 = second, and so on. Leave blank to show after manually ordered certificates.',
      validation: (Rule) => Rule.integer().min(1).max(999999),
    }),
    defineField({
      name: 'issueDate', title: 'Issue date', type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
      description: 'Optional. Leave blank if the exact date is unknown.',
    }),
    defineField({
      name: 'image', title: 'Certificate image', type: 'image',
      options: { hotspot: false },
      fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string' })],
    }),
    defineField({ name: 'pdf', title: 'Certificate PDF', type: 'file', options: { accept: '.pdf' } }),
    defineField({
      name: 'verificationUrl', title: 'Verification URL', type: 'url',
      validation: (Rule) => Rule.uri({ scheme: ['https', 'http'] }),
    }),
  ],
  orderings: [
    { title: 'Display order', name: 'displayOrder', by: [{ field: 'displayOrder', direction: 'asc' }, { field: 'issueDate', direction: 'desc' }, { field: 'title', direction: 'asc' }] },
    { title: 'Newest first', name: 'newest', by: [{ field: 'issueDate', direction: 'desc' }] },
  ],
  preview: { select: { title: 'title', subtitle: 'issuer', media: 'image' } },
});
