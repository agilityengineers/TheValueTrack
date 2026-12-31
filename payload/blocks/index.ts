import type { Block, Field } from 'payload';
import { anchor, background, chips, heading, icon, image, link, panel } from '../fields/shared';

// The sections a page can be built from. Each one is a section the site already
// had, so a page assembled here looks like the rest of the site whatever is put
// on it: the design lives in the section, the words and order live in the admin.
//
// The site draws each block in components/blocks/RenderBlocks.tsx.

const rowLabel = '/payload/components/TextRowLabel#TextRowLabel';

const tone: Field = {
  name: 'tone',
  label: 'Colour',
  type: 'select',
  defaultValue: 'green',
  options: [
    { label: 'Brand green', value: 'green' },
    { label: 'Brand navy', value: 'navy' },
  ],
};

const mediaIs =
  (...kinds: string[]) =>
  (_: unknown, siblingData: Record<string, unknown>) =>
    kinds.includes(String(siblingData?.media));

/* ---- Openings ---- */

const HomeHero: Block = {
  slug: 'homeHero',
  interfaceName: 'HomeHeroBlock',
  labels: { singular: 'Home hero', plural: 'Home heroes' },
  admin: { group: 'Openings' },
  fields: [
    { name: 'eyebrow', label: 'Small heading', type: 'text', admin: { description: 'Left blank, the firm’s tagline is used.' } },
    {
      name: 'headline',
      type: 'text',
      required: true,
      admin: { description: 'Short sentences work best: each one is kept whole on a line where it fits.' },
    },
    { name: 'intro', label: 'Supporting line', type: 'textarea' },
    image('image', 'Background photo'),
    {
      name: 'pathways',
      label: 'Pathway cards',
      type: 'array',
      labels: { singular: 'Pathway', plural: 'Pathways' },
      maxRows: 3,
      admin: { initCollapsed: true, components: { RowLabel: rowLabel } },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true, admin: { width: '60%' } },
            { ...tone, admin: { width: '40%' } } as Field,
          ],
        },
        { name: 'copy', label: 'Description', type: 'text' },
        link('cta', 'Link', { required: true }),
      ],
    },
    {
      type: 'collapsible',
      label: 'Line under the cards',
      admin: { initCollapsed: true },
      fields: [
        { name: 'footnoteLead', label: 'Opening words', type: 'text', admin: { description: 'For example: “Start with a”' } },
        link('footnote', 'Linked words'),
      ],
    },
  ],
};

const Hero: Block = {
  slug: 'hero',
  interfaceName: 'PageHeroBlock',
  labels: { singular: 'Page hero', plural: 'Page heroes' },
  admin: { group: 'Openings' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Small heading', type: 'text', admin: { width: '35%' } },
        { name: 'title', label: 'Headline', type: 'text', required: true, admin: { width: '65%' } },
      ],
    },
    { name: 'intro', label: 'Opening paragraph', type: 'textarea' },
    link('cta', 'Button', { description: 'Optional.' }),
    {
      name: 'media',
      label: 'Beside the text',
      type: 'select',
      defaultValue: 'none',
      options: [
        { label: 'Nothing — text only', value: 'none' },
        { label: 'A photo', value: 'photo' },
        { label: 'A light card of key points', value: 'card' },
      ],
    },
    { ...image(), admin: { condition: mediaIs('photo'), hideGutter: true } } as Field,
    {
      name: 'portrait',
      label: 'Upright photo',
      type: 'checkbox',
      defaultValue: false,
      admin: { condition: mediaIs('photo'), description: 'Tick for a portrait: it is shown taller and narrower.' },
    },
    { ...chips, admin: { ...chips.admin, condition: mediaIs('photo') } } as Field,
    panel(mediaIs('card')),
  ],
};

/* ---- Sections ---- */

const Split: Block = {
  slug: 'split',
  interfaceName: 'SplitBlock',
  labels: { singular: 'Text and picture', plural: 'Text and picture sections' },
  admin: { group: 'Sections' },
  fields: [
    ...heading({ sub: false }),
    { name: 'body', label: 'Paragraph', type: 'textarea' },
    {
      type: 'collapsible',
      label: 'Lists under the paragraph',
      admin: { initCollapsed: true, description: 'All optional. Use the one that suits the section.' },
      fields: [
        chips,
        {
          name: 'checklist',
          label: 'Check list',
          type: 'array',
          labels: { singular: 'Line', plural: 'Lines' },
          maxRows: 8,
          admin: { initCollapsed: true, components: { RowLabel: rowLabel } },
          fields: [{ name: 'text', type: 'text', required: true }],
        },
        {
          name: 'details',
          label: 'Terms and details',
          type: 'array',
          labels: { singular: 'Term', plural: 'Terms' },
          maxRows: 6,
          admin: { initCollapsed: true, components: { RowLabel: rowLabel } },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'term', type: 'text', required: true, admin: { width: '40%' } },
                { name: 'detail', type: 'text', admin: { width: '60%' } },
              ],
            },
          ],
        },
      ],
    },
    link('cta', 'Link', { description: 'Optional.' }),
    {
      name: 'ctaStyle',
      label: 'Show the link as',
      type: 'select',
      defaultValue: 'arrow',
      options: [
        { label: 'Green text with an arrow', value: 'arrow' },
        { label: 'A green button', value: 'button' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'media',
          label: 'Beside the text',
          type: 'select',
          defaultValue: 'photo',
          options: [
            { label: 'A photo', value: 'photo' },
            { label: 'A photo with a navy panel over its lower edge', value: 'photoPanel' },
            { label: 'A navy panel of key points', value: 'panel' },
            { label: 'A light card of key points', value: 'card' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'mediaSide',
          label: 'Its side',
          type: 'select',
          defaultValue: 'right',
          options: [
            { label: 'Right of the text', value: 'right' },
            { label: 'Left of the text', value: 'left' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    { ...image(), admin: { condition: mediaIs('photo', 'photoPanel'), hideGutter: true } } as Field,
    panel(mediaIs('photoPanel', 'panel', 'card')),
    { type: 'row', fields: [background, anchor] },
  ],
};

const Cards: Block = {
  slug: 'cards',
  interfaceName: 'CardsBlock',
  labels: { singular: 'Cards', plural: 'Card sections' },
  admin: { group: 'Sections' },
  fields: [
    ...heading(),
    {
      name: 'style',
      type: 'select',
      defaultValue: 'plain',
      options: [
        { label: 'Plain cards — a title and a sentence or two', value: 'plain' },
        { label: 'Linked cards — an icon, and the whole card is a link', value: 'linked' },
      ],
    },
    {
      name: 'cards',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 8,
      labels: { singular: 'Card', plural: 'Cards' },
      admin: {
        initCollapsed: true,
        description: 'Three or four cards fill a row.',
        components: { RowLabel: rowLabel },
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'copy', label: 'Text', type: 'textarea' },
        {
          type: 'row',
          admin: { condition: (data, _sibling, { blockData }) => blockData?.style === 'linked' },
          fields: [
            { ...icon(), admin: { width: '35%' } } as Field,
            {
              name: 'href',
              label: 'Goes to',
              type: 'text',
              admin: { width: '65%', description: 'A page on this site, for example /value-building/ or /sell-your-business/#options.' },
            },
          ],
        },
      ],
    },
    link('cta', 'Link under the cards', { description: 'Optional.' }),
    { type: 'row', fields: [background, anchor] },
  ],
};

const Process: Block = {
  slug: 'process',
  interfaceName: 'ProcessBlock',
  labels: { singular: 'Process track', plural: 'Process tracks' },
  admin: { group: 'Sections' },
  fields: [
    ...heading(),
    {
      name: 'steps',
      type: 'array',
      required: true,
      minRows: 3,
      maxRows: 4,
      labels: { singular: 'Step', plural: 'Steps' },
      admin: {
        initCollapsed: true,
        description: 'Three or four numbered stations along a line. Best used once on a page.',
        components: { RowLabel: rowLabel },
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'copy', label: 'Text', type: 'textarea' },
      ],
    },
    { type: 'row', fields: [background, anchor] },
  ],
};

const Stats: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: 'Facts strip', plural: 'Facts strips' },
  admin: { group: 'Sections' },
  fields: [
    {
      name: 'items',
      label: 'Facts',
      type: 'array',
      required: true,
      minRows: 2,
      maxRows: 4,
      labels: { singular: 'Fact', plural: 'Facts' },
      admin: { initCollapsed: true, components: { RowLabel: rowLabel } },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '40%', description: 'Small capitals, above.' } },
            { name: 'value', type: 'text', required: true, admin: { width: '35%', description: 'Large, below.' } },
            { ...icon(), admin: { width: '25%' } } as Field,
          ],
        },
      ],
    },
  ],
};

const RichText: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Free text', plural: 'Free text sections' },
  admin: { group: 'Sections' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Small heading', type: 'text', admin: { width: '35%' } },
        { name: 'title', label: 'Headline', type: 'text', admin: { width: '65%', description: 'Optional.' } },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      admin: { description: 'Headings, lists, links, quotes and pictures, styled like a blog post.' },
    },
    { type: 'row', fields: [background, anchor] },
  ],
};

const Faq: Block = {
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'Questions and answers', plural: 'Questions and answers' },
  admin: { group: 'Sections' },
  fields: [
    {
      name: 'groups',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Group', plural: 'Groups' },
      admin: {
        description: 'Questions open with a click. They are also passed to search engines as an FAQ.',
        components: { RowLabel: rowLabel },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Group heading', type: 'text', required: true, admin: { width: '65%' } },
            { ...anchor, admin: { width: '35%', description: 'Optional, for links straight to this group.' } } as Field,
          ],
        },
        {
          name: 'items',
          label: 'Questions',
          type: 'array',
          required: true,
          minRows: 1,
          labels: { singular: 'Question', plural: 'Questions' },
          admin: { initCollapsed: true, components: { RowLabel: rowLabel } },
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'textarea', required: true },
          ],
        },
      ],
    },
  ],
};

/* ---- Bands ---- */

const Band: Block = {
  slug: 'band',
  interfaceName: 'BandBlock',
  labels: { singular: 'Solid band with columns', plural: 'Solid bands with columns' },
  admin: { group: 'Bands' },
  fields: [
    { name: 'title', label: 'Headline', type: 'text', required: true },
    { name: 'intro', label: 'Supporting line', type: 'textarea' },
    {
      name: 'columns',
      type: 'array',
      required: true,
      minRows: 2,
      maxRows: 4,
      labels: { singular: 'Column', plural: 'Columns' },
      admin: { initCollapsed: true, components: { RowLabel: rowLabel } },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'copy', label: 'Text', type: 'textarea' },
      ],
    },
    tone,
  ],
};

const Cta: Block = {
  slug: 'cta',
  interfaceName: 'CtaBlock',
  labels: { singular: 'Call-to-action band', plural: 'Call-to-action bands' },
  admin: { group: 'Bands' },
  fields: [
    { name: 'title', label: 'Headline', type: 'text', required: true },
    { name: 'body', label: 'Supporting line', type: 'textarea' },
    link('cta', 'Button', { required: true }),
    tone,
  ],
};

const Conversation: Block = {
  slug: 'conversation',
  interfaceName: 'ConversationBlock',
  labels: { singular: 'Standard closing band', plural: 'Standard closing bands' },
  admin: { group: 'Bands' },
  fields: [
    {
      name: 'title',
      label: 'Headline for this page only',
      type: 'text',
      admin: {
        description:
          'Leave blank. The closing band — the complimentary conversation — is worded once, under Site settings → Closing band, and shown the same on every page. Fill this in only to say something different here.',
      },
    },
    { name: 'body', label: 'Supporting line for this page only', type: 'textarea' },
  ],
};

/* ---- Live content: sections that show something managed elsewhere in the admin ---- */

const Testimonials: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: 'Client quotes', plural: 'Client quotes' },
  admin: { group: 'Live content' },
  fields: [
    {
      name: 'title',
      label: 'Headline',
      type: 'text',
      required: true,
      defaultValue: 'What owners value about working with us',
      admin: {
        description:
          'Shows the quotes ticked “Show on website” under Client quotes. With none ticked, the whole section stays off the page.',
      },
    },
  ],
};

const Engagements: Block = {
  slug: 'engagements',
  interfaceName: 'EngagementsBlock',
  labels: { singular: 'Speaking engagements', plural: 'Speaking engagements' },
  admin: { group: 'Live content' },
  fields: [
    {
      type: 'collapsible',
      label: 'Featured row',
      admin: { description: 'The engagements themselves are managed under Speaking engagements.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'featuredEyebrow', label: 'Small heading', type: 'text', defaultValue: 'Featured', admin: { width: '35%' } },
            { name: 'featuredTitle', label: 'Headline', type: 'text', required: true, defaultValue: 'Featured engagements', admin: { width: '65%' } },
          ],
        },
        { name: 'featuredSub', label: 'Supporting line', type: 'text' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Catalog of the others',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'catalogEyebrow', label: 'Small heading', type: 'text', defaultValue: 'Appearances & Media', admin: { width: '35%' } },
            { name: 'catalogTitle', label: 'Headline', type: 'text', required: true, defaultValue: 'Explore appearances and media.', admin: { width: '65%' } },
          ],
        },
      ],
    },
  ],
};

const Founder: Block = {
  slug: 'founder',
  interfaceName: 'FounderBlock',
  labels: { singular: 'Person profile', plural: 'Person profiles' },
  admin: { group: 'Sections' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Small heading', type: 'text', admin: { width: '35%' } },
        { name: 'name', type: 'text', required: true, admin: { width: '65%' } },
      ],
    },
    { name: 'bio', label: 'Biography', type: 'textarea', required: true },
    image('image', 'Headshot'),
    link('cta', 'Link', { description: 'Optional.' }),
    {
      name: 'linkedinLabel',
      label: 'LinkedIn link wording',
      type: 'text',
      admin: { description: 'Optional. Links to the LinkedIn address in Site settings. Left blank, no LinkedIn link is shown.' },
    },
  ],
};

/* ---- Forms ---- */

const Contact: Block = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: 'Contact section', plural: 'Contact sections' },
  admin: { group: 'Forms' },
  fields: [
    {
      type: 'collapsible',
      label: 'Introduction',
      admin: { description: 'Leave all three blank on a page whose hero already says this.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'eyebrow', label: 'Small heading', type: 'text', admin: { width: '35%' } },
            { name: 'title', label: 'Headline', type: 'text', admin: { width: '65%' } },
          ],
        },
        { name: 'intro', label: 'Paragraph', type: 'textarea' },
      ],
    },
    {
      name: 'booking',
      label: 'Booking card',
      type: 'group',
      admin: {
        description:
          'Shown while visitors schedule through Calendly (Site settings → How visitors schedule); the button opens your Calendly page. When they use the website form instead, the text and button change to suit.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', defaultValue: 'Complimentary introductory conversation', admin: { width: '60%' } },
            { name: 'meta', label: 'Line in green', type: 'text', defaultValue: '30 minutes • Confidential', admin: { width: '40%' } },
          ],
        },
        { name: 'body', label: 'Text', type: 'text', defaultValue: 'Choose an available date and time through our scheduling partner.' },
        { name: 'buttonLabel', label: 'Button wording', type: 'text', defaultValue: 'View Available Times' },
      ],
    },
    {
      name: 'formTitle',
      label: 'Heading above the form',
      type: 'text',
      defaultValue: 'Prefer to send a message?',
      admin: { description: 'The phone, email and LinkedIn lines come from Site settings.' },
    },
  ],
};

const Inquiry: Block = {
  slug: 'inquiry',
  interfaceName: 'InquiryBlock',
  labels: { singular: 'Speaking inquiry form', plural: 'Speaking inquiry forms' },
  admin: { group: 'Forms' },
  fields: [
    ...heading({ sub: false }),
    { name: 'body', label: 'Paragraph', type: 'textarea' },
    { name: 'formTitle', label: 'Heading above the form', type: 'text', defaultValue: 'Invite David to speak' },
    { ...anchor, defaultValue: 'inquire' } as Field,
  ],
};

// Every section is listed on its page by its own headline (SectionLabel), which
// takes the place of Payload's optional, separate "block name".
// Each also has a small diagram for the "Add section" drawer, drawn by
// scripts/draw-section-thumbnails.mjs.
const forEditors = (block: Block): Block => ({
  ...block,
  admin: {
    ...block.admin,
    disableBlockName: true,
    components: { ...block.admin?.components, Label: '/payload/components/SectionLabel#SectionLabel' },
    images: {
      thumbnail: { url: `/admin/sections/${block.slug}.svg`, alt: `Diagram of the layout of this section` },
    },
  },
});

export const pageBlocks: Block[] = [
  Hero,
  HomeHero,
  Split,
  Cards,
  Process,
  Stats,
  Faq,
  Founder,
  RichText,
  Band,
  Cta,
  Conversation,
  Testimonials,
  Engagements,
  Contact,
  Inquiry,
].map(forEditors);
