import type { CollectionConfig } from 'payload';
import { isOwnerOrAdmin } from '../access';
import { sendLeadNotification } from '../email/leadNotification';

export const LEAD_STATUSES = [
  { label: 'New', value: 'new' },
  { label: 'Contacted', value: 'contacted' },
  { label: 'Meeting booked', value: 'meeting-booked' },
  { label: 'Qualified', value: 'qualified' },
  { label: 'Client', value: 'client' },
  { label: 'Not a fit', value: 'not-a-fit' },
] as const;

export const LEAD_PATHWAYS = [
  { label: 'Value growth', value: 'value-growth' },
  { label: 'Business exit', value: 'business-exit' },
  { label: 'Valuation', value: 'valuation' },
  { label: 'Speaking', value: 'speaking' },
  { label: 'Self-assessment', value: 'assessment' },
  { label: 'General', value: 'general' },
] as const;

const submitted = { readOnly: true } as const;

// Everything sent through the website: contact messages, speaking inquiries
// and completed self-assessments. Visitors never write here directly — the
// site's own form handlers create each lead on the server.
export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'pathway', 'status', 'source', 'createdAt'],
    listSearchableFields: ['name', 'email', 'company'],
    group: 'Leads',
    description:
      'Every message, speaking inquiry and completed self-assessment from the website. Change the status as a lead moves forward, and keep notes.',
  },
  defaultSort: '-createdAt',
  access: {
    create: () => false,
    read: isOwnerOrAdmin,
    update: isOwnerOrAdmin,
    delete: isOwnerOrAdmin,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'new',
          index: true,
          options: [...LEAD_STATUSES],
        },
        {
          name: 'pathway',
          type: 'select',
          required: true,
          defaultValue: 'general',
          index: true,
          options: [...LEAD_PATHWAYS],
        },
      ],
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: { description: 'Private notes. Never shown on the website.' },
    },
    {
      name: 'source',
      type: 'select',
      required: true,
      options: [
        { label: 'Contact form', value: 'contact' },
        { label: 'Speaking inquiry', value: 'speaking' },
        { label: 'Self-assessment', value: 'assessment' },
      ],
      admin: { ...submitted, position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: submitted },
        { name: 'email', type: 'email', required: true, admin: submitted },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'company', label: 'Company or organization', type: 'text', admin: submitted },
        { name: 'phone', type: 'text', admin: submitted },
      ],
    },
    { name: 'topic', type: 'text', admin: { ...submitted, condition: (data) => Boolean(data?.topic) } },
    {
      name: 'message',
      type: 'textarea',
      admin: { ...submitted, condition: (data) => Boolean(data?.message) },
    },
    {
      type: 'row',
      admin: { condition: (data) => data?.source === 'speaking' },
      fields: [
        { name: 'eventDate', label: 'Event date', type: 'text', admin: submitted },
        { name: 'format', type: 'text', admin: submitted },
      ],
    },
    {
      type: 'collapsible',
      label: 'Self-assessment result',
      admin: { condition: (data) => data?.source === 'assessment' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'assessmentScore', label: 'Score', type: 'number', admin: submitted },
            { name: 'assessmentTotal', label: 'Out of', type: 'number', admin: submitted },
            { name: 'assessmentBand', label: 'Band', type: 'text', admin: submitted },
          ],
        },
        {
          name: 'assessmentAnswers',
          label: 'Answers',
          type: 'array',
          admin: {
            ...submitted,
            // One compact line per answer; open a row only if needed.
            initCollapsed: true,
            components: { RowLabel: '/payload/components/AnswerRowLabel#AnswerRowLabel' },
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'statement', type: 'text', admin: { ...submitted, width: '80%' } },
                {
                  name: 'answer',
                  type: 'select',
                  options: [
                    { label: 'Yes', value: 'yes' },
                    { label: 'No', value: 'no' },
                  ],
                  admin: { ...submitted, width: '20%' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation === 'create') await sendLeadNotification(req.payload, doc);
        return doc;
      },
    ],
  },
};
