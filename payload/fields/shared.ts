import type { Field, GroupField } from 'payload';
import { BUILT_IN_IMAGES, ICONS } from '../../lib/builtIn';

// The pieces most section blocks share, so every block asks for a link, a
// picture or a background colour in exactly the same way.

const LINK_HELP =
  'A page on this site (/contact-us/), a place on the same page (#options), or a full web address (https://…). Full addresses open in a new tab.';

export const validLink = (value: unknown) =>
  !value || (typeof value === 'string' && /^(\/|#|https?:\/\/|mailto:|tel:)/.test(value.trim()))
    ? true
    : 'Start with / for a page on this site, # for a place on this page, or https:// for another site.';

/** A text link or button: its wording and where it goes. */
export function link(name: string, label: string, { required = false, description }: { required?: boolean; description?: string } = {}): GroupField {
  return {
    name,
    label,
    type: 'group',
    admin: { description, hideGutter: true },
    fields: [
      {
        type: 'row',
        fields: [
          { name: 'label', label: 'Wording', type: 'text', required, admin: { width: '50%' } },
          {
            name: 'href',
            label: 'Goes to',
            type: 'text',
            required,
            validate: validLink,
            admin: { width: '50%', description: LINK_HELP },
          },
        ],
      },
    ],
  };
}

/** A photograph: one that ships with the site, or one uploaded to Images and files. */
export function image(name = 'image', label = 'Photo'): GroupField {
  return {
    name,
    label,
    type: 'group',
    admin: { hideGutter: true },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'builtIn',
            label: 'Site photograph',
            type: 'select',
            options: [...BUILT_IN_IMAGES],
            admin: { width: '50%', description: 'One of the photographs that ship with the site.' },
          },
          {
            name: 'upload',
            label: 'Or your own',
            type: 'upload',
            relationTo: 'media',
            admin: { width: '50%', description: 'An uploaded picture is used in place of the site photograph.' },
          },
        ],
      },
      {
        name: 'alt',
        label: 'Description',
        type: 'text',
        admin: {
          description:
            'What the picture shows, read aloud to visitors who cannot see it. Left blank, an uploaded picture uses its own description.',
        },
      },
    ],
  };
}

export const background: Field = {
  name: 'background',
  type: 'select',
  defaultValue: 'white',
  options: [
    { label: 'White', value: 'white' },
    { label: 'Soft green', value: 'green' },
    { label: 'Soft blue', value: 'blue' },
  ],
  admin: { width: '50%', description: 'Alternate white and soft tints down the page.' },
};

export const anchor: Field = {
  name: 'anchor',
  label: 'Anchor',
  type: 'text',
  validate: (value: unknown) =>
    !value || (typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))
      ? true
      : 'Use lowercase letters, numbers and hyphens only.',
  admin: {
    width: '50%',
    description: 'Optional. A short name other pages can link straight to: “options” makes /this-page/#options.',
  },
};

export const icon = (required = false): Field => ({
  name: 'icon',
  type: 'select',
  required,
  options: [...ICONS],
});

/** Eyebrow, headline and supporting line — the opening of most sections. */
export const heading = ({ sub = true }: { sub?: boolean } = {}): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'eyebrow',
        label: 'Small heading',
        type: 'text',
        admin: { width: '35%', description: 'The short line in green capitals above the headline.' },
      },
      { name: 'title', label: 'Headline', type: 'text', required: true, admin: { width: '65%' } },
    ],
  },
  ...(sub ? [{ name: 'sub', label: 'Supporting line', type: 'textarea' } satisfies Field] : []),
];

/** Short phrases shown as pills. */
export const chips: Field = {
  name: 'chips',
  label: 'Pills',
  type: 'array',
  labels: { singular: 'Pill', plural: 'Pills' },
  maxRows: 6,
  admin: {
    initCollapsed: true,
    description: 'Optional. Two or three short phrases shown as pills, for example “Full sale”, “Partial sale”.',
    components: { RowLabel: '/payload/components/TextRowLabel#TextRowLabel' },
  },
  fields: [{ name: 'text', type: 'text', required: true }],
};

/** A titled panel of short term-and-detail pairs, with an optional icon each. */
export const panel = (condition: (data: unknown, siblingData: Record<string, unknown>) => boolean): Field => ({
  name: 'panel',
  type: 'group',
  admin: { condition, hideGutter: true },
  fields: [
    { name: 'title', label: 'Panel heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Line', plural: 'Lines' },
      maxRows: 4,
      admin: { initCollapsed: true, components: { RowLabel: '/payload/components/TextRowLabel#TextRowLabel' } },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'term', type: 'text', required: true, admin: { width: '35%' } },
            { name: 'detail', type: 'text', admin: { width: '40%' } },
            { ...icon(), admin: { width: '25%', description: 'Shown on the light card only.' } } as Field,
          ],
        },
      ],
    },
  ],
});
