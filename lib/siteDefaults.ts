// The firm's contact details, menus and closing band as they ship with the
// site. They are the starting values of Site settings in the admin, and what the
// site shows when no database is connected.
//
// This file imports nothing, so the admin's start-up (payload/seed.ts) can read
// it as well as the site.

// Page addresses match the previous WordPress site exactly (trailing slash included).
export const routes = {
  home: '/',
  valueGrowth: '/value-building/',
  businessExit: '/sell-your-business/',
  exitOptions: '/sell-your-business/#options',
  exitApproached: '/sell-your-business/#approached',
  valuation: '/business-valuation/',
  about: '/about-us/',
  speaking: '/speaking/',
  faq: '/sell-business-faq/',
  blog: '/blog/',
  contact: '/contact-us/',
  assessment: '/assessment/',
  privacy: '/privacy/',
  terms: '/terms/',
} as const;

export const links = {
  linkedin: 'https://www.linkedin.com/in/davidshavzin/',
  // Weekly interview articles stay on the Insights platform.
  insights: 'https://insights.getonthevaluetrack.com',
  // Complimentary 30-minute conversation — the same link the previous site used.
  booking: 'https://calendly.com/david-getonthevaluetrack/30min',
  // The sign-up form for David's email newsletter, hosted by MailerLite. Every
  // newsletter button on the site uses this address; the footer's link is edited
  // in the admin (Site settings). The Privacy Policy describes this service.
  newsletter: 'https://preview.mailerlite.io/forms/2630463/207404580523214787/share',
} as const;

export const tagline = 'Strategy Today, A More Valuable Tomorrow.';

export type NavLink = { label: string; href: string };

/** How a visitor schedules a conversation: David's Calendly page, or the contact form. */
export type BookingMethod = 'calendly' | 'form';

export type SiteSettingsData = {
  phone: string;
  email: string;
  bookingMethod: BookingMethod;
  /** The Calendly page. Kept while the form is in use, for switching back. */
  booking: string;
  linkedin: string;
  linkedinLabel: string;
  primaryNav: NavLink[];
  resourcesLabel: string;
  resourcesNav: NavLink[];
  headerCta: NavLink;
  tagline: string;
  descriptor: string;
  footerColumns: { title: string; links: NavLink[] }[];
  closing: { title: string; body: string; ctaLabel: string; ctaHref: string };
};

export const defaultSiteSettings: SiteSettingsData = {
  phone: '(770) 329-5224',
  email: 'david@getonthevaluetrack.com',
  bookingMethod: 'calendly',
  booking: links.booking,
  linkedin: links.linkedin,
  linkedinLabel: 'David Shavzin on LinkedIn',
  // Header navigation (deck slide 5). Contact lives in the top bar and behind
  // the "Schedule a Conversation" button so the six items fit at the larger size.
  primaryNav: [
    { label: 'Value Growth', href: routes.valueGrowth },
    { label: 'Business Exit & M&A', href: routes.businessExit },
    { label: 'Valuation', href: routes.valuation },
    { label: 'About', href: routes.about },
    { label: 'Speaking & Media', href: routes.speaking },
  ],
  resourcesLabel: 'Resources',
  // "Blog" is David's own writing; "Insights" is the weekly interview series.
  resourcesNav: [
    { label: 'Blog', href: routes.blog },
    { label: 'FAQ', href: routes.faq },
    { label: 'Insights', href: links.insights },
  ],
  // No address of its own: it goes wherever visitors schedule (withScheduling).
  headerCta: { label: 'Schedule a Conversation', href: '' },
  tagline,
  descriptor: 'Value Growth and Exit Advisory',
  // Deck slide 53. Columns follow the header navigation.
  footerColumns: [
    {
      title: 'Services',
      links: [
        { label: 'Value Growth', href: routes.valueGrowth },
        { label: 'Business Exit & M&A', href: routes.businessExit },
        { label: 'Business Valuation', href: routes.valuation },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: routes.about },
        { label: 'Speaking & Media', href: routes.speaking },
        { label: 'Contact', href: routes.contact },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: routes.blog },
        { label: 'FAQ', href: routes.faq },
        { label: 'Self-Assessment', href: routes.assessment },
        { label: 'Insights', href: links.insights },
        { label: 'Newsletter', href: links.newsletter },
      ],
    },
  ],
  // The standard closing band: the firm's one primary call to action. Headline
  // from deck slide 51; the supporting line is the deck's own FAQ answer to
  // "How do I get started?".
  closing: {
    title: 'Let’s start a conversation.',
    body: 'Begin with a complimentary, confidential 30-minute conversation to discuss your goals, circumstances and potential next steps, without pressure.',
    ctaLabel: 'Schedule a Conversation',
    ctaHref: '',
  },
};

/** The message form on the Contact page. */
export const CONTACT_FORM_ANCHOR = 'message';

/**
 * Where scheduling a conversation leads. Every scheduling button asks this, so
 * the choice in the admin (Site settings → How visitors schedule) moves them together.
 */
export const schedulingHref = ({ bookingMethod, booking }: Pick<SiteSettingsData, 'bookingMethod' | 'booking'>) =>
  bookingMethod === 'form' ? `${routes.contact}#${CONTACT_FORM_ANCHOR}` : booking;

/** Points the header button and the closing band to scheduling when they have no address of their own. */
export const withScheduling = (settings: SiteSettingsData): SiteSettingsData => ({
  ...settings,
  headerCta: { ...settings.headerCta, href: settings.headerCta.href || schedulingHref(settings) },
  closing: { ...settings.closing, ctaHref: settings.closing.ctaHref || schedulingHref(settings) },
});

/** "(770) 329-5224" → "tel:7703295224" */
export const telHref = (display: string) => `tel:${display.replace(/[^\d+]/g, '')}`;

/** Links to another site open in a new tab. */
export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** The contact details as links, for pages that state them in running text. */
export const contactLinks = (settings: Pick<SiteSettingsData, 'phone' | 'email' | 'booking' | 'linkedin'>) => ({
  phone: { display: settings.phone, href: telHref(settings.phone) },
  email: { display: settings.email, href: `mailto:${settings.email}` },
  links: { booking: settings.booking, linkedin: settings.linkedin },
});

export type ContactLinks = ReturnType<typeof contactLinks>;
