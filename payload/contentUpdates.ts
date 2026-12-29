import type { Payload } from 'payload';
import { ASSESSMENT_TITLE, assessmentStatements, DEFAULT_BANDS } from '../lib/assessment';
import { BLOG_TOPICS, RETIRED_TOPICS, topicsForPost } from '../lib/blogTopics';
import { builtInPage } from '../lib/pages/builtIn';
import { links } from '../lib/siteDefaults';
import { engagements } from '../lib/speaking';
import type { Page, Post } from '../payload-types';
import { engagementData } from './engagementData';
import originalPostTopics from './seed-data/original-post-topics.json';

// One-time updates to content that is already in the database.
//
// Starting content is loaded once and never again (payload/seed.ts), so changing
// it in the code does nothing for a site that is already running. When David
// asks for new wording across the site, the change is made in the starting
// content and, here, in the database — once, the next time the site starts.
//
// The rule every step follows: a record is changed only if it still holds the
// text the site shipped with. Anything edited in the admin is left as it is and
// named in the log. Each step can safely run twice, and on a new database, whose
// content is already up to date, it finds nothing to change.
//
// To make another update later, add steps to UPDATES under new names.

const context = { disableRevalidate: true };

type Step = (payload: Payload) => Promise<string>;

const UPDATES: Record<string, Step> = {
  // David's edits of December 21, 2026.
  '2026-12-blog-topics': updateTopics,
  '2026-12-blog-front-page': clearPinnedPosts,
  '2026-12-assessment': updateAssessment,
  '2026-12-pages': updatePages,
  '2026-12-engagements': updateEngagements,
  '2026-12-newsletter-link': addNewsletterLink,
  // The choice between Calendly and the contact form, December 29, 2026.
  '2026-12-scheduling-buttons': followScheduling,
};

export async function applyContentUpdates(payload: Payload, finished: unknown) {
  const done = new Set(Array.isArray(finished) ? (finished as string[]) : []);

  for (const [name, step] of Object.entries(UPDATES)) {
    if (done.has(name)) continue;
    try {
      const summary = await step(payload);
      done.add(name);
      await payload.updateGlobal({ slug: 'seed-state', data: { contentUpdates: [...done] }, context });
      payload.logger.info(`Content update ${name}: ${summary}`);
    } catch (error) {
      // One step failing must not hold up the others; it is tried again at the next start.
      payload.logger.error({ err: error, msg: `Content update ${name} did not complete` });
    }
  }
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const idOf = (value: unknown) =>
  value && typeof value === 'object' ? (value as { id: number }).id : (value as number | null | undefined);

/** "3 updated", or "3 updated; left as edited: a, b". */
const report = (changed: string, kept: string[]) =>
  kept.length ? `${changed}; left as edited: ${kept.join(', ')}` : changed;

/**
 * Changes a page or a post, which can have two copies: the published one, and a
 * draft with edits not yet published. Each gets the change on its own, so nobody's
 * unfinished draft is published by it, nor lost. `change` returns the fields to
 * set, or null to leave that copy alone.
 */
async function updateBothCopies<T extends Page | Post>(
  payload: Payload,
  collection: 'pages' | 'posts',
  id: number,
  change: (doc: T) => Partial<T> | null,
) {
  const read = async (draft: boolean) => (await payload.findByID({ collection, id, draft, depth: 0 })) as T;
  const live = await read(false);
  const draft = await read(true);

  const save = async (doc: T, asDraft: boolean) => {
    const fields = change(doc);
    if (!fields) return false;
    const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = doc;
    await payload.update({
      collection,
      id,
      data: { ...rest, ...fields } as never,
      draft: asDraft,
      context,
    });
    return true;
  };

  const changedLive = live._status === 'published' ? await save(live, false) : false;
  const changedDraft = draft._status === 'draft' ? await save(draft, true) : false;
  return changedLive || changedDraft;
}

/* ---- Blog ---- */

/** Replaces the ten WordPress categories with David's six topics and re-files the imported posts. */
async function updateTopics(payload: Payload) {
  for (const topic of BLOG_TOPICS) {
    const { totalDocs } = await payload.count({ collection: 'topics', where: { slug: { equals: topic.slug } } });
    if (!totalDocs) await payload.create({ collection: 'topics', data: topic, context });
  }

  const { docs: topics } = await payload.find({ collection: 'topics', pagination: false, depth: 0 });
  const idBySlug = new Map(topics.map((topic) => [topic.slug, topic.id]));
  const slugById = new Map(topics.map((topic) => [topic.id, topic.slug]));

  let refiled = 0;
  const kept: string[] = [];
  for (const [slug, original] of Object.entries(originalPostTopics as Record<string, string[]>)) {
    const { docs } = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 0 });
    if (!docs[0]) continue;
    const wanted = topicsForPost(slug);
    const changed = await updateBothCopies<Post>(payload, 'posts', docs[0].id, (post) => {
      const current = (post.topics ?? []).map((topic) => slugById.get(idOf(topic)!) ?? '');
      if (same(current, wanted)) return null;
      if (!same([...current].sort(), [...original].sort())) {
        kept.push(slug);
        return null;
      }
      return { topics: wanted.map((topic) => idBySlug.get(topic)!) };
    });
    if (changed) refiled += 1;
  }

  // An old topic goes once no post, published or draft, is filed under it.
  const { docs: posts } = await payload.find({ collection: 'posts', pagination: false, depth: 0 });
  const { docs: drafts } = await payload.find({ collection: 'posts', draft: true, pagination: false, depth: 0 });
  const inUse = new Set([...posts, ...drafts].flatMap((post) => (post.topics ?? []).map(idOf)));
  let removed = 0;
  for (const retired of RETIRED_TOPICS) {
    const topic = topics.find((item) => item.slug === retired.slug);
    if (!topic) continue;
    if (inUse.has(topic.id) || topic.name !== retired.name) {
      kept.push(`the topic “${topic.name}”`);
      continue;
    }
    await payload.delete({ collection: 'topics', id: topic.id, context });
    removed += 1;
  }

  return report(`${refiled} posts re-filed under ${BLOG_TOPICS.length} topics, ${removed} old topics removed`, [...new Set(kept)]);
}

// The posts the site first pinned to the top of the blog page, in order.
const PINNED = [
  'the-election-came-and-went-your-business-needs-to-keep-moving',
  'your-company-is-losing-value',
  'business-valuation-reality-what-is-my-business-worth-and-why',
];

/** Unpins those three, so the newest posts lead the blog page. */
async function clearPinnedPosts(payload: Payload) {
  const front = await payload.findGlobal({ slug: 'blog-front-page', depth: 1 });
  const slots = front.slots ?? [];
  if (!slots.length) return 'nothing was pinned';

  const chosen = slots.map((slot) => (slot.post && typeof slot.post === 'object' ? slot.post.slug : ''));
  if (!same(chosen, PINNED) || slots.some((slot) => slot.pinUntil)) return report('nothing changed', ['the featured articles']);

  await payload.updateGlobal({ slug: 'blog-front-page', data: { slots: [], fillWithNewest: true }, context });
  return 'the newest posts now lead the blog page';
}

/* ---- Self-assessment ---- */

const ORIGINAL_STATEMENTS = [
  'Financial reports are reliable and timely.',
  'Earnings and cash flow are sustainable.',
  'Customer concentration is manageable.',
  'Revenue is reasonably predictable.',
  'Key processes are documented.',
  'Leadership can operate without me.',
  'Major legal and operational risks are managed.',
  'I understand what drives business value.',
  'My personal financial and transition goals are clear.',
  'I have a coordinated advisory team.',
];

const ORIGINAL_BANDS = [
  ['Build on strengths', 70, ''],
  ['Address gaps', 35, ''],
  ['Prioritize foundations', 0, ''],
];

async function updateAssessment(payload: Payload) {
  const current = await payload.findGlobal({ slug: 'assessment' });
  const statements = (current.statements ?? []).map(({ text }) => text);
  const bands = (current.bands ?? []).map(({ label, minPercent, message }) => [label, minPercent, message ?? '']);
  const newBands = DEFAULT_BANDS.map(({ label, minPercent }) => ({ label, minPercent }));
  if (same(statements, assessmentStatements)) return 'already up to date';

  // The statements and the bands go together: David's bands count out of his twenty.
  if (!same(statements, ORIGINAL_STATEMENTS) || !same(bands, ORIGINAL_BANDS)) {
    return report('nothing changed', ['the statements and score bands']);
  }
  await payload.updateGlobal({
    slug: 'assessment',
    data: { statements: assessmentStatements.map((text) => ({ text })), bands: newBands },
    context,
  });
  return `${assessmentStatements.length} statements and ${newBands.length} score bands`;
}

/* ---- Pages ---- */

type Section = NonNullable<Page['layout']>[number];
type SectionOf<T extends Section['blockType']> = Extract<Section, { blockType: T }>;

/** A section of a page as the site now ships it. */
function shipped<T extends Section['blockType']>(page: string, blockType: T, title?: string): SectionOf<T> {
  const section = builtInPage(page)?.layout.find(
    (item) => item.blockType === blockType && (!title || ('title' in item && item.title === title)),
  );
  if (!section) throw new Error(`No ${blockType} section in the built-in ${page} page`);
  return section as SectionOf<T>;
}

const ORIGINAL_INTRO =
  'Founded in 2000, The Value Track is a boutique value growth and exit advisory firm based in the Atlanta area. We help privately held business owners build value and navigate ownership transitions, combining strategic consulting with hands-on M&A experience.';
const ORIGINAL_BIO =
  'David brings 12 years of corporate M&A, finance and operations experience and more than 25 years advising business owners. He co-founded XPX Atlanta and served as its president, and is a past president of IMC Georgia.';
const ORIGINAL_ASSESSMENT_TITLE = 'How ready is your business for its next chapter?';
const ORIGINAL_CHECKLIST = [
  'Financial reports are reliable and timely.',
  'Leadership can operate without me.',
  'Customer concentration is manageable.',
  'Key processes are documented.',
  'I understand what drives business value.',
  'My personal financial and transition goals are clear.',
];
const ORIGINAL_CATALOG_TITLE = 'Explore appearances and media.';
const ORIGINAL_TALKS = [
  ['Think like a buyer', 'Build transferable value and reduce risk.'],
  ['Exit strategy & M&A', 'Understand options, preparation and the sale process.'],
  ['Business valuation', 'Understand what drives value and how buyers evaluate it.'],
];

/** One change to a page: finds its section by the original text, and returns the section changed, or null. */
type SectionEdit = { page: string; what: string; edit: (section: Section) => Section | null };

const PAGE_EDITS: SectionEdit[] = [
  {
    page: 'home',
    what: 'the firm’s introduction',
    edit: (section) =>
      section.blockType === 'split' && section.body === ORIGINAL_INTRO
        ? { ...section, body: shipped('about-us', 'hero').intro }
        : null,
  },
  {
    page: 'home',
    what: 'the self-assessment title',
    edit: (section) =>
      section.blockType === 'split' && section.title === ORIGINAL_ASSESSMENT_TITLE
        ? { ...section, title: ASSESSMENT_TITLE }
        : null,
  },
  {
    page: 'home',
    what: 'the self-assessment’s sample statements',
    edit: (section) =>
      section.blockType === 'split' && same((section.checklist ?? []).map(({ text }) => text), ORIGINAL_CHECKLIST)
        ? { ...section, checklist: shipped('home', 'split', ASSESSMENT_TITLE).checklist }
        : null,
  },
  {
    page: 'about-us',
    what: 'the firm’s introduction',
    edit: (section) =>
      section.blockType === 'hero' && section.intro === ORIGINAL_INTRO
        ? { ...section, intro: shipped('about-us', 'hero').intro }
        : null,
  },
  {
    page: 'about-us',
    what: 'David’s biography',
    edit: (section) =>
      section.blockType === 'founder' && section.bio === ORIGINAL_BIO
        ? { ...section, bio: shipped('about-us', 'founder').bio }
        : null,
  },
  {
    page: 'speaking',
    what: 'the talks',
    edit: (section) => {
      if (section.blockType !== 'cards') return null;
      if (!same((section.cards ?? []).map(({ title, copy }) => [title, copy]), ORIGINAL_TALKS)) return null;
      const talks = shipped('speaking', 'cards');
      // A link added in the admin stays.
      return { ...section, cards: talks.cards, cta: section.cta?.href ? section.cta : talks.cta };
    },
  },
  {
    page: 'speaking',
    what: 'the appearances heading',
    edit: (section) =>
      section.blockType === 'engagements' && section.catalogTitle === ORIGINAL_CATALOG_TITLE
        ? { ...section, catalogTitle: shipped('speaking', 'engagements').catalogTitle }
        : null,
  },
];

async function updatePages(payload: Payload) {
  const pending = new Set(PAGE_EDITS);

  for (const slug of new Set(PAGE_EDITS.map(({ page }) => page))) {
    const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0 });
    if (!docs[0]) continue;
    await updateBothCopies<Page>(payload, 'pages', docs[0].id, (page) => {
      let changed = false;
      const layout = (page.layout ?? []).map((original) => {
        let section = original;
        for (const item of PAGE_EDITS.filter(({ page: address }) => address === slug)) {
          const next = item.edit(section);
          if (!next) continue;
          section = next;
          changed = true;
          pending.delete(item);
        }
        return section;
      });
      return changed ? { layout } : null;
    });
  }

  // On a new database every edit is still pending because the pages already hold the new text.
  if (pending.size === PAGE_EDITS.length) return 'nothing to change';
  return report(
    `${PAGE_EDITS.length - pending.size} pieces of wording`,
    [...pending].map(({ page, what }) => `${what} (${page})`),
  );
}

/* ---- Speaking engagements ---- */

// The engagements the site started with, by id in lib/speaking.ts: their
// organization and title at the time. One is updated only while both still stand
// and it has no date of its own.
const ORIGINAL_ENGAGEMENTS: Record<string, { organization: string; title?: string; date?: string }> = {
  vistage: { organization: 'Vistage', title: 'Value growth, valuation and exit readiness.' },
  'national-salon-suites-conference': {
    organization: 'National Salon Suites Conference',
    title: 'Exit Strategy and What It’s Worth.',
  },
  'atlanta-airport-chamber': {
    organization: 'Atlanta Airport Chamber',
    title: 'What’s Keeping Your Business from Growing?',
  },
  'business-infrastructure-podcast': {
    organization: 'Business Infrastructure Podcast',
    title: 'Episode 061: The One Thing You Need to Know About Exit Planning.',
    date: '2019-09-01',
  },
  'morehouse-innovation-entrepreneurship-center': { organization: 'Morehouse Innovation & Entrepreneurship Center' },
  'georgia-association-of-business-brokers': { organization: 'Georgia Association of Business Brokers' },
  'atlanta-bar-association': { organization: 'Atlanta Bar Association' },
  'financial-planning-association': { organization: 'Financial Planning Association' },
  'exit-planning-exchange': { organization: 'Exit Planning Exchange (XPX)' },
  'institute-of-management-consultants-usa': { organization: 'Institute of Management Consultants USA' },
  naifa: { organization: 'NAIFA' },
  'technology-association-of-georgia': { organization: 'Technology Association of Georgia' },
  'georgia-society-of-cpas': { organization: 'The Georgia Society of CPAs' },
};

/** Gives the starting engagements David's titles and years, and adds the ones new to his list. */
async function updateEngagements(payload: Payload) {
  const { docs } = await payload.find({ collection: 'engagements', pagination: false, depth: 0 });
  let updated = 0;
  let added = 0;
  const kept: string[] = [];

  for (const engagement of engagements) {
    const data = engagementData(engagement);
    if (docs.some((doc) => doc.organization === data.organization && (doc.title ?? '') === (data.title ?? ''))) continue;

    const original = ORIGINAL_ENGAGEMENTS[engagement.id];
    if (!original) {
      await payload.create({ collection: 'engagements', data, context });
      added += 1;
      continue;
    }

    const existing = docs.find(
      (doc) =>
        doc.organization === original.organization &&
        (doc.title ?? '') === (original.title ?? '') &&
        (doc.date?.slice(0, 10) ?? '') === (original.date ?? ''),
    );
    // Edited in the admin, or deleted there: either way it is not brought back.
    if (!existing) {
      kept.push(original.organization);
      continue;
    }
    const { organization, title, date } = data;
    await payload.update({ collection: 'engagements', id: existing.id, data: { organization, title, date }, context });
    updated += 1;
  }

  return report(`${updated} engagements updated, ${added} added`, kept);
}

/* ---- Site settings ---- */

const NEWSLETTER_LINK = { label: 'Newsletter', href: links.newsletter };

/** Adds the newsletter to the footer column that holds the blog. */
async function addNewsletterLink(payload: Payload) {
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 });
  const columns = settings.footerColumns ?? [];
  if (columns.some((column) => column.links?.some(({ href }) => href === NEWSLETTER_LINK.href))) return 'already there';

  const target = columns.find((column) => column.links?.some(({ href }) => href === '/blog/'));
  if (!target) return report('nothing changed', ['the footer, which has no column with the blog']);

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      footerColumns: columns.map((column) =>
        column === target ? { ...column, links: [...(column.links ?? []), NEWSLETTER_LINK] } : column,
      ),
    },
    context,
  });
  return `added to the footer’s “${target.title}” column`;
}

/* ---- Scheduling ---- */

/**
 * The header button and the closing band used to open the Contact page. With no
 * address of their own they follow “How visitors schedule” in Site settings.
 */
async function followScheduling(payload: Payload) {
  const { headerCta, closing } = await payload.findGlobal({ slug: 'site-settings', depth: 0 });
  const wasContact = (href: string | null | undefined) => href?.trim() === '/contact-us/';
  const kept = [
    headerCta?.href && !wasContact(headerCta.href) ? 'the header button' : '',
    closing?.ctaHref && !wasContact(closing.ctaHref) ? 'the closing band' : '',
  ].filter(Boolean);

  const header = wasContact(headerCta?.href);
  const band = wasContact(closing?.ctaHref);
  if (!header && !band) return report('nothing to change', kept);

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      ...(header ? { headerCta: { ...headerCta, href: '' } } : {}),
      ...(band ? { closing: { ...closing, ctaHref: '' } } : {}),
    },
    context,
  });
  return report(`${[header && 'the header button', band && 'the closing band'].filter(Boolean).join(' and ')}: now following the scheduling choice`, kept);
}
