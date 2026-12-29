// The pages the site ships with, section by section: the deck's own wording
// ("The Value Track Website Refresh 2027", Draft 5), checked against it
// sentence by sentence.
//
// They are the starting content of Pages in the admin, loaded once on first
// start (payload/seed.ts), and what the site shows when no database is
// connected. Once loaded, the admin's copy is the one that counts: edit pages
// there, not here.
//
// Each section is written exactly as the admin stores it, so the same data
// serves both. This file imports only other import-free files, so the admin's
// start-up can read it as well as the site.

import type { Page } from '@/payload-types';
import { ASSESSMENT_TITLE, assessmentStatements } from '../assessment';
import { faqGroups } from '../faq';
import { routes, tagline } from '../siteDefaults';
import { speakingOneSheet, speakingTopics } from '../speaking';

export type PageSection = NonNullable<Page['layout']>[number];

export type BuiltInPage = {
  slug: string;
  title: string;
  seo: { title?: string; fullTitle?: boolean; description?: string };
  layout: PageSection[];
};

const STRENGTHS = {
  title: 'Strategy Through Execution',
  items: [
    { icon: 'briefcase' as const, term: 'Experience', detail: 'Finance • operations • M&A' },
    { icon: 'eye' as const, term: 'Perspective', detail: 'Think like a buyer' },
    { icon: 'target' as const, term: 'Execution', detail: 'Practical advisory support' },
  ],
};

const FIRM_INTRO =
  'Founded in 2000, The Value Track partners with business owners to build business value and navigate ownership transitions, combining decades of value growth consulting and sell-side M&A experience. We help owners maximize the value of their life’s work and, when they are ready, lead them through the entire sale process to a successful closing.';

// Six of the self-assessment's twenty statements, as a taste of it on the home page.
const SAMPLE_STATEMENTS = [0, 5, 7, 11, 13, 19].map((index) => ({ text: assessmentStatements[index] }));

const CONVERSATION_INTRO =
  'Whether you want to increase business value, explore succession or discuss selling your company, we welcome a confidential conversation.';

const BOOKING = {
  title: 'Complimentary introductory conversation',
  meta: '30 minutes • Confidential',
  body: 'Choose an available date and time through our scheduling partner.',
  buttonLabel: 'View Available Times',
};

/* ---- Home (deck slides 7–12) ---- */

const home: BuiltInPage = {
  slug: 'home',
  title: 'Home',
  seo: {
    title: 'Value Growth & Business Exit Planning | The Value Track',
    fullTitle: true,
    description: 'Build business value and explore ownership transitions with The Value Track.',
  },
  layout: [
    {
      // Two equal pathways, clear from the first screen (slide 7).
      blockType: 'homeHero',
      eyebrow: tagline.replace(/\.$/, ''),
      headline: 'Build value. Create options. Exit on your terms.',
      intro: 'Value growth and exit advisory for privately held business owners.',
      image: { builtIn: 'hero' },
      pathways: [
        {
          title: 'Value Growth',
          copy: 'Build a stronger, more valuable business.',
          tone: 'green',
          cta: { label: 'Explore value growth', href: routes.valueGrowth },
        },
        {
          title: 'Business Exit & M&A',
          copy: 'Prepare for and execute the right ownership transition.',
          tone: 'navy',
          cta: { label: 'Explore exit options', href: routes.businessExit },
        },
      ],
      footnoteLead: 'Start with a',
      footnote: { label: 'complimentary 30-minute conversation', href: routes.contact },
    },
    {
      blockType: 'stats',
      items: [
        { icon: 'chart', label: 'In Business Since', value: '2000' },
        { icon: 'award', label: 'Advising Owners', value: '25+ Years' },
        { icon: 'users', label: 'Our Approach', value: 'Team-Based' },
        { icon: 'calendar', label: 'Complimentary', value: '30-Min Call' },
      ],
    },
    {
      // Slide 8: text beside a photo, with the Buyer's Lens panel.
      blockType: 'split',
      eyebrow: 'Our Philosophy',
      title: 'The best time to build value is before you need to.',
      body: 'We help you think like a buyer long before you need one. Build a stronger business today and create more options for tomorrow.',
      cta: { label: 'Explore our approach', href: routes.valueGrowth },
      ctaStyle: 'arrow',
      media: 'photoPanel',
      mediaSide: 'right',
      image: { builtIn: 'advisoryTeam', alt: 'Business owners and advisors in discussion around a table' },
      panel: {
        title: 'The Buyer’s Lens',
        items: [
          { term: 'Performance', detail: 'Sustainable earnings' },
          { term: 'Transferability', detail: 'A business beyond its owner' },
          { term: 'Options', detail: 'Greater flexibility' },
        ],
      },
      background: 'white',
    },
    {
      // Slide 9: three starting points, each leading into a service page.
      blockType: 'cards',
      eyebrow: 'Start Here',
      title: 'Where are you today?',
      sub: 'You do not need to have all the answers before starting a conversation.',
      style: 'linked',
      cards: [
        {
          icon: 'trendingUp',
          title: 'Growing',
          copy: 'Strengthen performance, reduce risk and build transferable value.',
          href: routes.valueGrowth,
        },
        {
          icon: 'compass',
          title: 'Considering a transition',
          copy: 'Understand succession, partial sale and other ownership options.',
          href: routes.exitOptions,
        },
        {
          icon: 'inboundOffer',
          title: 'Approached by a buyer',
          copy: 'Evaluate the opportunity before committing to a process.',
          href: routes.exitApproached,
        },
      ],
      background: 'green',
    },
    {
      // Slide 10.
      blockType: 'band',
      title: 'Preparation and execution. One connected approach.',
      intro: 'Strategic consulting, finance, operations and sell-side M&A — one connected advisory approach.',
      columns: [
        {
          title: 'Buyer perspective',
          copy: 'Think like a buyer: understand value drivers, transferability and risk.',
        },
        {
          title: 'Hands-on partnership',
          copy: 'We go beyond assessments and recommendations, working alongside owners, management teams and specialized advisors to implement initiatives that strengthen business performance and increase enterprise value.',
        },
        {
          title: 'Collaborative team',
          copy: 'Work alongside your legal, tax, financial and other advisors.',
        },
      ],
      tone: 'green',
    },
    {
      // Slide 31: about the firm; David's own profile lives on the About page.
      blockType: 'split',
      eyebrow: 'About The Value Track',
      title: 'Strategic thinking. Practical execution.',
      body: FIRM_INTRO,
      cta: { label: 'Get to know our approach', href: routes.about },
      ctaStyle: 'arrow',
      media: 'card',
      mediaSide: 'right',
      panel: STRENGTHS,
      background: 'white',
    },
    {
      // Slide 11: shows nothing until a quote is marked "Show on website".
      blockType: 'testimonials',
      title: 'What owners value about working with us',
    },
    {
      // Slide 12, with David's own title.
      blockType: 'split',
      eyebrow: 'Self-Assessment',
      title: ASSESSMENT_TITLE,
      body: 'Take a quick self-assessment of your business and personal readiness. Identify the areas that deserve attention and, if helpful, discuss your results with us.',
      checklist: SAMPLE_STATEMENTS,
      cta: { label: 'Take the Self-Assessment', href: routes.assessment },
      ctaStyle: 'button',
      media: 'photo',
      mediaSide: 'left',
      image: { builtIn: 'ownersInConversation', alt: 'Two business owners talking through their plans' },
      background: 'green',
    },
    {
      // Slides 51–52: booking first, the short form second.
      blockType: 'contact',
      eyebrow: 'Contact Us',
      title: 'Let’s start a conversation.',
      intro: CONVERSATION_INTRO,
      booking: BOOKING,
      formTitle: 'Prefer to send a message?',
    },
  ],
};

/* ---- Value Growth (deck slides 14–17) ---- */

const valueGrowth: BuiltInPage = {
  slug: 'value-building',
  title: 'Value Growth',
  seo: {
    title: 'Increase Business Value',
    description: 'Strengthen earnings, reduce risk and build transferable value.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'Value Growth',
      title: 'Increase the value of your business.',
      intro: 'Build sustainable earnings, reduce risk and make your business less dependent on you. A more transferable business gives you more choices, whether or not you plan to sell.',
      cta: { label: 'Discuss your growth priorities', href: routes.contact },
      media: 'photo',
      image: { builtIn: 'leadershipTeam', alt: 'A leadership team standing together on a manufacturing floor' },
      chips: [{ text: 'Strengthen earnings' }, { text: 'Reduce risk' }, { text: 'Build management depth' }],
    },
    {
      blockType: 'cards',
      eyebrow: 'Value Drivers',
      title: 'Think like a buyer. Run a better business.',
      sub: 'A buyer looks beyond revenue and earnings to the durability of the business.',
      style: 'plain',
      cards: [
        {
          title: 'Financial strength',
          copy: 'Sustainable earnings, cash flow, and reliable financial reporting.',
        },
        {
          title: 'Transferability',
          copy: 'Buyers want a business that can thrive without its current owner. Building a strong management team, documenting critical processes and reducing owner dependence can significantly improve transferability and attractiveness to buyers.',
        },
        {
          title: 'Market resilience',
          copy: 'Customer diversity, recurring revenue, and competitive position.',
        },
      ],
      background: 'white',
    },
    {
      blockType: 'process',
      eyebrow: 'Our Approach',
      title: 'Turn priorities into progress.',
      sub: 'A practical plan, tailored to your business and objectives.',
      steps: [
        { title: 'Assess', copy: 'Understand current value, risks, and owner goals.' },
        { title: 'Prioritize', copy: 'Identify opportunities with meaningful impact.' },
        { title: 'Execute', copy: 'Work with your team and advisors to implement changes.' },
        { title: 'Track', copy: 'Monitor results and revisit priorities as conditions change.' },
      ],
      background: 'green',
    },
    {
      blockType: 'cta',
      title: 'Start with a clearer picture.',
      body: 'You do not need to be preparing for a sale to benefit from a buyer-focused assessment of your business. Identify opportunities and decide what to work on first.',
      cta: { label: 'Take the Self-Assessment', href: routes.assessment },
      tone: 'green',
    },
  ],
};

/* ---- Business Exit & M&A (deck slides 19–24) ----
   The home page links straight to two parts of this page: #options and #approached. */

const businessExit: BuiltInPage = {
  slug: 'sell-your-business',
  title: 'Business Exit & M&A',
  seo: {
    title: 'Sell Your Business | M&A Advisory',
    description: 'Explore succession, partial or full sale with experienced sell-side M&A guidance.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'Business Exit & M&A',
      title: 'Selling your business starts with the right strategy.',
      intro: 'Whether you are considering succession, a partial sale or a full exit, we help you evaluate your options and execute the right strategy. Our sell-side M&A and business brokerage experience connects preparation with execution.',
      cta: { label: 'Explore your exit options', href: '#options' },
      media: 'photo',
      image: { builtIn: 'ownerReflecting', alt: 'A business owner looking out of an office window, thinking' },
      chips: [{ text: 'Full sale' }, { text: 'Partial sale' }, { text: 'Succession' }],
    },
    {
      blockType: 'cards',
      eyebrow: 'Exit Options',
      title: 'There is more than one way to exit.',
      sub: 'The right structure depends on your objectives, timeline, business and family.',
      style: 'plain',
      cards: [
        {
          title: 'Third-party sale',
          copy: 'Strategic or financial buyer; full or partial ownership sale.',
        },
        {
          title: 'Internal transition',
          copy: 'Family succession or management ownership.',
        },
        {
          title: 'Other structures',
          copy: 'Recapitalization, merger or staged transition where appropriate.',
        },
      ],
      background: 'white',
      anchor: 'options',
    },
    {
      blockType: 'split',
      eyebrow: 'Owner Readiness',
      title: 'Prepare yourself, not just your company.',
      body: 'What will life after selling your business look like? How much capital will you need? What role do you want to retain? We collaborate with your financial, tax and estate advisors to align your personal and business plans.',
      chips: [{ text: 'Life' }, { text: 'Capital' }, { text: 'Future role' }],
      cta: { label: 'Assess your readiness', href: routes.assessment },
      ctaStyle: 'arrow',
      media: 'photo',
      mediaSide: 'left',
      image: { builtIn: 'ownersInConversation', alt: 'Two business owners talking through their plans' },
      background: 'green',
    },
    {
      blockType: 'process',
      eyebrow: 'Transaction Process',
      title: 'From preparation to closing.',
      sub: 'Our sell-side M&A process helps you stay focused on running your business.',
      steps: [
        {
          title: 'Prepare',
          copy: 'Assess business readiness, establish realistic valuation expectations, normalize financial results and develop a compelling presentation of your business, its strengths and growth opportunities.',
        },
        {
          title: 'Go to market',
          copy: 'Develop a targeted buyer strategy, confidentially market the business, identify and qualify prospective buyers, and manage communications while protecting sensitive information.',
        },
        {
          title: 'Negotiate',
          copy: 'Evaluate competing offers, negotiate purchase price and deal structure, assess buyer fit, and navigate the letter of intent to achieve terms aligned with your financial and personal objectives.',
        },
        {
          title: 'Close',
          copy: 'Manage the due diligence process, address emerging issues, collaborate with your legal, tax and financial advisors, and help facilitate a successful closing and ownership transition.',
        },
      ],
      background: 'white',
    },
    {
      blockType: 'split',
      eyebrow: 'Unsolicited Offers',
      title: 'Someone wants to buy your business. Now what?',
      body: 'An unsolicited offer can create opportunity — and risk. Before sharing sensitive information or agreeing to exclusivity, evaluate the buyer, the terms and your alternatives.',
      cta: { label: 'Discuss the opportunity confidentially', href: routes.contact },
      ctaStyle: 'arrow',
      media: 'panel',
      mediaSide: 'right',
      panel: {
        title: 'Before You Respond',
        items: [
          { term: 'Protect', detail: 'Confidentiality' },
          { term: 'Evaluate', detail: 'Buyer and offer' },
          { term: 'Compare', detail: 'Alternatives' },
        ],
      },
      background: 'blue',
      anchor: 'approached',
    },
    {
      blockType: 'cards',
      eyebrow: 'Deal Quality',
      title: 'A successful exit is more than the price.',
      sub: 'Evaluate the whole outcome, not simply the headline number.',
      style: 'plain',
      cards: [
        {
          title: 'Economics',
          copy: 'Cash at closing, contingent payments, taxes, and risk.',
        },
        {
          title: 'People',
          copy: 'Employees, family, culture, and continuity.',
        },
        {
          title: 'Your future',
          copy: 'Timing, future involvement, and personal goals.',
        },
      ],
      background: 'white',
    },
    { blockType: 'conversation' },
  ],
};

/* ---- Business Valuation (deck slides 26–29) ----
   The page describes an advisor-led value conversation; it makes no promise of
   an instant or certified appraisal. */

const valuation: BuiltInPage = {
  slug: 'business-valuation',
  title: 'Business Valuation',
  seo: {
    title: 'Business Valuation | What Is Your Business Worth?',
    fullTitle: true,
    description: 'Understand what drives your company’s potential market value and plan your next step.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'Business Valuation',
      title: 'What is your business worth — and why?',
      intro: 'Understand the earnings, risks and market factors that shape your company’s potential value. Use that insight to prioritize improvements and make informed ownership decisions.',
      cta: { label: 'Discuss your business value', href: routes.contact },
      media: 'photo',
      image: { builtIn: 'ownerAdvisorReview', alt: 'A business owner and an advisor reviewing a document together' },
      chips: [{ text: 'Earnings' }, { text: 'Risk' }, { text: 'Market' }],
    },
    {
      blockType: 'cards',
      eyebrow: 'Value Framework',
      title: 'Value is more than a multiple.',
      sub: 'Two companies with similar earnings can command very different prices.',
      style: 'plain',
      cards: [
        {
          title: 'Earnings',
          copy: 'Normalized EBITDA or other sustainable earnings, cash flow, and appropriate valuation multiples.',
        },
        {
          title: 'Risk & opportunity',
          copy: 'Owner dependence, customer concentration, growth, and market conditions.',
        },
        {
          title: 'Transaction context',
          copy: 'Buyer fit, financing, deal structure, and terms.',
        },
      ],
      background: 'white',
    },
    {
      blockType: 'cards',
      eyebrow: 'When It Helps',
      title: 'Know your value before you need it.',
      sub: 'A realistic starting point makes planning more productive.',
      style: 'plain',
      cards: [
        {
          title: 'Growth planning',
          copy: 'Establish a baseline and monitor improvements.',
        },
        {
          title: 'Ownership transition',
          copy: 'Evaluate readiness and align expectations.',
        },
        {
          title: 'Buyer discussions',
          copy: 'Make informed decisions when opportunities arise.',
        },
      ],
      background: 'green',
    },
    {
      blockType: 'process',
      eyebrow: 'The Value Discussion',
      title: 'Start with a business value conversation.',
      sub: 'Start with an advisor-led business value assessment. We discuss your earnings, value drivers and objectives, then determine whether a more detailed valuation is appropriate.',
      steps: [
        { title: 'Share high-level context' },
        { title: 'Discuss earnings and risks' },
        { title: 'Agree on the next step' },
      ],
      background: 'white',
    },
    { blockType: 'conversation' },
  ],
};

/* ---- About (deck slides 31–34): the firm first, then David ---- */

const about: BuiltInPage = {
  slug: 'about-us',
  title: 'About',
  seo: {
    title: 'About The Value Track',
    fullTitle: true,
    description: 'Meet the firm and its collaborative advisory approach.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'About',
      title: 'Strategic thinking. Practical execution.',
      intro: FIRM_INTRO,
      cta: { label: 'Get to know our approach', href: '#advisory-team' },
      media: 'card',
      panel: STRENGTHS,
    },
    {
      blockType: 'founder',
      eyebrow: 'Founder',
      name: 'David Shavzin',
      bio: 'David has spent over 25 years helping business owners build value and execute successful ownership transitions, following 12 years in M&A, finance, and operations with a $20 billion global corporation. He is a co-founder and past president of Exit Planning Exchange (XPX) Atlanta and past president of the Institute of Management Consultants – Georgia.',
      image: { builtIn: 'davidHeadshot', alt: 'David Shavzin' },
      cta: { label: 'Explore speaking and media', href: routes.speaking },
      linkedinLabel: 'Connect on LinkedIn',
    },
    {
      blockType: 'split',
      eyebrow: 'Advisory Team',
      title: 'Better outcomes require the right team.',
      body: 'We work collaboratively with your existing advisors and help identify additional expertise when needed.',
      details: [
        { term: 'Business & transaction', detail: 'Strategy, value growth, exit planning and M&A' },
        { term: 'Legal & tax', detail: 'Transaction counsel, accounting and tax structuring' },
        { term: 'Personal & financial', detail: 'Financial, estate and family planning' },
        { term: 'Business consultants', detail: 'Marketing, operations, AI and technology' },
      ],
      media: 'photo',
      mediaSide: 'right',
      image: { builtIn: 'advisoryTeam', alt: 'Business owners and advisors in discussion around a table' },
      background: 'green',
      anchor: 'advisory-team',
    },
    {
      // Service scenarios, not claims of completed client results (slide 34 notes).
      blockType: 'cards',
      eyebrow: 'Experience',
      title: 'Experience across the business lifecycle.',
      sub: 'Examples of the decisions we help owners navigate.',
      style: 'plain',
      cards: [
        {
          title: 'Growth',
          copy: 'Build management depth and reduce owner dependence.',
        },
        {
          title: 'Succession',
          copy: 'Evaluate family or management succession options.',
        },
        {
          title: 'Exit',
          copy: 'Prepare for a transaction and compare deal structures.',
        },
      ],
      background: 'white',
    },
    { blockType: 'conversation' },
  ],
};

/* ---- Speaking & Media (deck slides 36–40) ---- */

const speaking: BuiltInPage = {
  slug: 'speaking',
  title: 'Speaking & Media',
  seo: {
    title: 'David Shavzin | Speaking & Media',
    fullTitle: true,
    description: 'Explore presentations, podcasts and workshops.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'Speaking & Media',
      title: 'Practical insights for owners and their advisors.',
      intro: 'David Shavzin speaks on business exit planning, value growth, business valuation and M&A. Drawing on real advisory and transaction experience, he delivers practical insights for owners, executives and their advisors.',
      cta: { label: 'Invite David to speak', href: '#inquire' },
      media: 'photo',
      image: {
        builtIn: 'davidSpeaking',
        alt: 'David Shavzin speaking at a podium at the Morehouse Innovation & Entrepreneurship Center',
      },
      portrait: true,
    },
    {
      blockType: 'cards',
      eyebrow: 'Topics',
      title: 'Topics that matter to business owners.',
      sub: 'Presentations can be tailored to your audience and format.',
      style: 'plain',
      cards: speakingTopics.map(({ title, copy }) => ({ title, copy })),
      cta: { label: 'Download David’s speaking one-sheet (PDF)', href: speakingOneSheet },
      background: 'white',
    },
    {
      blockType: 'engagements',
      featuredEyebrow: 'Featured',
      featuredTitle: 'Featured engagements',
      featuredSub: 'Selected examples of presentations and conversations.',
      catalogEyebrow: 'Appearances & Media',
      catalogTitle: 'A sampling of appearances and media',
    },
    {
      blockType: 'inquiry',
      eyebrow: 'Planning an Event',
      title: 'Planning an event?',
      body: 'For speaking or media inquiries, contact The Value Track.',
      formTitle: 'Invite David to speak',
      anchor: 'inquire',
    },
  ],
};

/* ---- FAQ (deck slides 42–43) ---- */

const faq: BuiltInPage = {
  slug: 'sell-business-faq',
  title: 'FAQ',
  seo: {
    title: 'Business Exit Planning FAQ',
    description: 'Answers to common valuation and exit questions.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      intro: 'Answers on building value, planning your exit and selling your business.',
      media: 'none',
    },
    {
      blockType: 'faq',
      groups: faqGroups.map(({ id, title, items }) => ({
        title,
        anchor: id,
        items: items.map(({ question, answer }) => ({ question, answer })),
      })),
    },
    { blockType: 'conversation' },
  ],
};

/* ---- Contact (deck slides 51–52) ---- */

const contact: BuiltInPage = {
  slug: 'contact-us',
  title: 'Contact',
  seo: {
    title: 'Contact The Value Track',
    fullTitle: true,
    description: 'Schedule a complimentary 30-minute conversation.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'Contact',
      title: 'Let’s start a conversation.',
      intro: `${CONVERSATION_INTRO} Schedule a complimentary 30-minute introductory call.`,
      media: 'none',
    },
    {
      // The hero above carries the headline, so the section has no introduction of its own.
      blockType: 'contact',
      booking: BOOKING,
      formTitle: 'Prefer to send a message?',
    },
  ],
};

export const builtInPages: BuiltInPage[] = [
  home,
  valueGrowth,
  businessExit,
  valuation,
  about,
  speaking,
  faq,
  contact,
];

export const builtInPage = (slug: string) => builtInPages.find((page) => page.slug === slug);
