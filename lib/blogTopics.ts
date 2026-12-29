// The blog's topics, and which of them each imported post is filed under.
//
// The WordPress site had ten categories. David replaced them with these six on
// December 21, 2026, and every post was re-filed. Four places share this list:
// the importer (scripts/import-wordpress.ts), the one-time update of a database
// that still has the old topics (payload/contentUpdates.ts), and the redirects
// for the old category addresses (next.config.ts).
//
// It is starting content: once the admin is running, topics and the posts under
// them are managed there. This file imports nothing, so all of the above can read it.

export type BlogTopic = { name: string; slug: string; order: number };

/** In the order David listed them, which is the order the blog page shows. */
export const BLOG_TOPICS: BlogTopic[] = [
  { name: 'Value Growth & Exit Planning', slug: 'value-growth-exit-planning', order: 1 },
  { name: 'Owner Readiness & Personal Planning', slug: 'owner-readiness-personal-planning', order: 2 },
  { name: 'Understanding Business Valuation', slug: 'understanding-business-valuation', order: 3 },
  { name: 'Exit Options & Deal Structures', slug: 'exit-options-deal-structures', order: 4 },
  { name: 'The M&A Process & Timeline', slug: 'ma-process-timeline', order: 5 },
  { name: 'Building a Strong Advisory Team', slug: 'building-advisory-team', order: 6 },
];

const VALUE_GROWTH = 'value-growth-exit-planning';
const READINESS = 'owner-readiness-personal-planning';
const VALUATION = 'understanding-business-valuation';
const OPTIONS = 'exit-options-deal-structures';
const PROCESS = 'ma-process-timeline';
const TEAM = 'building-advisory-team';

// Posts not listed are filed under the first topic, which most of David's
// writing is about. The first topic of a post is the one shown on its card.
const DEFAULT_TOPICS = [VALUE_GROWTH];

const POST_TOPICS: Record<string, string[]> = {
  'business-exit-planning-five-decisions-to-make-before-2027': [VALUE_GROWTH, READINESS],
  'business-valuation-reality-what-is-my-business-worth-and-why': [VALUATION],
  'selling-my-business': [PROCESS],
  'exit-strategy-value-creation-many-businesses-never-sell-many-owners-do-not-get-the-price-they-need-what-about-you': [VALUE_GROWTH, VALUATION],
  'when-you-hear-hey-i-want-to-buy-your-business-but-you-have-no-exit-strategy': [PROCESS, VALUATION],
  'should-i-sell-my-business-without-an-advisor': [TEAM, PROCESS],
  'family-business-transfer-conversations-talking-with-your-adult-children-about-succession-planning': [READINESS, OPTIONS],
  'sell-my-business-now-wait-for-the-economy': [PROCESS, VALUATION],
  'exit-planning-succession-planning-a-team-sport': [TEAM],
  'the-value-track-exit-succession-planning-generation-to-generation-a-client-case-study-cda-inc': [OPTIONS, VALUE_GROWTH],
  'breadth-of-business-exit-planning-succession-planning-options-real-client-examples': [OPTIONS],
  'exit-succession-planning-many-options-for-business-exit-structure': [OPTIONS],
  'exit-planning-succession-planning-knowing-your-business-value': [VALUATION],
  'our-clients-personal-balance-sheet-optimizing-business-value': [READINESS, TEAM],
  'business-merger-strategic-growth-tool-and-an-exit-strategy': [OPTIONS, VALUE_GROWTH],
  'what-is-your-business-worth-business-valuation': [VALUATION],
  'exit-planning-succession-planning-nine-options-for-exit': [OPTIONS],
  'exit-planning-and-business-value-what-is-your-business-worth': [VALUATION],
};

/** The topics of an imported post, by its address. */
export const topicsForPost = (slug: string): string[] => POST_TOPICS[slug] ?? DEFAULT_TOPICS;

/**
 * The WordPress categories, and the topic that now covers each one's subject.
 * `to` is left out where no one topic does; those addresses go to the whole blog.
 */
export const RETIRED_TOPICS: { name: string; slug: string; to?: string }[] = [
  { name: 'Selling My Business', slug: 'selling-my-business', to: PROCESS },
  { name: 'Exit Strategy and Succession Planning', slug: 'exit-planning-succession-planning', to: VALUE_GROWTH },
  { name: 'Value Creation', slug: 'building-business-value', to: VALUE_GROWTH },
  { name: 'Business Valuation', slug: 'business-valuation', to: VALUATION },
  { name: 'Family Business', slug: 'family-business', to: READINESS },
  { name: 'Business Risk', slug: 'business-risk', to: VALUE_GROWTH },
  { name: 'Success! Stories', slug: 'success-stories', to: VALUE_GROWTH },
  { name: 'Thoughts for Financial Advisors', slug: 'thoughts-for-financial-advisors', to: TEAM },
  { name: 'General', slug: 'general' },
  { name: 'Podcasts & Speaking', slug: 'podcast-listen-exit-succession-valuebuild' },
];
