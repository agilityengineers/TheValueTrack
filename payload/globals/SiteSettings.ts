import type { Field, GlobalConfig } from 'payload';
import { anyone, isOwnerOrAdmin } from '../access';
import { validLink } from '../fields/shared';
import { revalidateSite } from '../hooks/revalidate';

const rowLabel = '/payload/components/TextRowLabel#TextRowLabel';

const SCHEDULING_LINK =
  'Leave blank to follow “How visitors schedule” under Contact details. Or enter a page on this site (/contact-us/) or a full web address.';

const webAddress = (value: unknown) =>
  !value || (typeof value === 'string' && /^https?:\/\//.test(value))
    ? true
    : 'Enter a full web address, starting with https://';

const menuLinks = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Link', plural: 'Links' },
  admin: { initCollapsed: true, description, components: { RowLabel: rowLabel } },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', label: 'Wording', type: 'text', required: true, admin: { width: '45%' } },
        {
          name: 'href',
          label: 'Goes to',
          type: 'text',
          required: true,
          validate: validLink,
          admin: { width: '55%', description: 'A page on this site (/about-us/) or a full web address, which opens in a new tab.' },
        },
      ],
    },
  ],
});

// What every page shares: the firm's contact details, the header and footer
// menus, and the closing band. The starting values are the ones in lib/site.ts,
// which the site also falls back to when the database is unreachable.
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: {
    group: 'Website',
    description:
      'Contact details, the menus at the top and bottom of every page, and the closing band. A change here shows across the whole site.',
  },
  access: {
    read: anyone,
    update: isOwnerOrAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact details',
          description: 'Shown in the top bar, the footer, the contact section and wherever a page links to them.',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', required: true, admin: { width: '50%', description: 'As it should be shown: (770) 329-5224' } },
                { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
              ],
            },
            {
              name: 'bookingMethod',
              label: 'How visitors schedule',
              type: 'radio',
              defaultValue: 'calendly',
              options: [
                { label: 'Calendly', value: 'calendly' },
                { label: 'Website form', value: 'form' },
              ],
              admin: {
                description:
                  'Where every “Schedule a Conversation” button leads. Calendly: visitors pick a time on your calendar. Website form: they send a request through the contact form, which is saved under Leads, and you reply to arrange a time.',
              },
            },
            {
              name: 'booking',
              label: 'Calendly address',
              type: 'text',
              required: true,
              validate: webAddress,
              admin: {
                description: 'Your Calendly page for the complimentary 30-minute conversation.',
                condition: (data) => data?.bookingMethod !== 'form',
              },
            },
            {
              type: 'row',
              fields: [
                { name: 'linkedin', label: 'LinkedIn', type: 'text', validate: webAddress, admin: { width: '50%' } },
                {
                  name: 'linkedinLabel',
                  label: 'LinkedIn wording',
                  type: 'text',
                  admin: { width: '50%', description: 'For example: David Shavzin on LinkedIn' },
                },
              ],
            },
          ],
        },
        {
          label: 'Header',
          description: 'The menu across the top of every page. Keep it short enough to sit on one line.',
          fields: [
            menuLinks('primaryNav', 'Main menu'),
            { name: 'resourcesLabel', label: 'Drop-down menu name', type: 'text', defaultValue: 'Resources' },
            menuLinks('resourcesNav', 'Drop-down menu', 'Remove every link to take the drop-down out of the header.'),
            {
              name: 'headerCta',
              label: 'Button',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', label: 'Wording', type: 'text', required: true, admin: { width: '45%' } },
                    { name: 'href', label: 'Goes to', type: 'text', validate: validLink, admin: { width: '55%', description: SCHEDULING_LINK } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'tagline', type: 'text', required: true, admin: { width: '55%', description: 'Also the small heading over the home page’s headline.' } },
                { name: 'descriptor', label: 'Line under the tagline', type: 'text', admin: { width: '45%' } },
              ],
            },
            {
              name: 'footerColumns',
              label: 'Link columns',
              type: 'array',
              labels: { singular: 'Column', plural: 'Columns' },
              maxRows: 3,
              admin: {
                initCollapsed: true,
                description: 'Up to three columns of links. The “Get in Touch” column is filled in from the contact details.',
                components: { RowLabel: rowLabel },
              },
              fields: [{ name: 'title', type: 'text', required: true }, menuLinks('links', 'Links')],
            },
          ],
        },
        {
          label: 'Closing band',
          description:
            'The solid green band that closes most pages and every blog post — the firm’s one standing invitation. Worded once, here.',
          fields: [
            {
              name: 'closing',
              label: false,
              type: 'group',
              fields: [
                { name: 'title', label: 'Headline', type: 'text', required: true },
                { name: 'body', label: 'Supporting line', type: 'textarea' },
                {
                  type: 'row',
                  fields: [
                    { name: 'ctaLabel', label: 'Button wording', type: 'text', required: true, admin: { width: '45%' } },
                    { name: 'ctaHref', label: 'Goes to', type: 'text', validate: validLink, admin: { width: '55%', description: SCHEDULING_LINK } },
                  ],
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
      ({ doc, req }) => {
        revalidateSite(req);
        return doc;
      },
    ],
  },
};
