// The site's connection to the admin (Payload CMS). Every function here
// degrades gracefully: with no database configured, or with the database
// unreachable, the site falls back to the content built into the code and the
// forms log their submissions instead of storing them. The public site never
// fails because the admin is unavailable.

import config from '@payload-config';
import { getPayload, type Payload, type Where } from 'payload';
import { cache } from 'react';
import type { StaticImageData } from 'next/image';
import type { Engagement as CmsEngagement, Lead, Media, Page, Post, Topic } from '@/payload-types';
import { assessmentStatements, DEFAULT_BANDS, type AssessmentBand } from './assessment';
import { loadBlogSnapshot, type BlogSnapshot, type SnapshotPost } from './blogSnapshot';
import { SYSTEM_PAGE_SLUGS } from './builtIn';
import { builtInPage, builtInPages, type PageSection } from './pages/builtIn';
import { readingMinutes, richTextToPlain, summarise } from './richText';
import { defaultSiteSettings, withScheduling, type SiteSettingsData } from './siteDefaults';
import { bundledClips, engagements as builtInEngagements } from './speaking';
import { testimonials as builtInTestimonials } from './testimonials';

/** True when a database and secret are set, so the admin can run. */
export const cmsConfigured = () =>
  Boolean(process.env.DATABASE_URL && (process.env.PAYLOAD_SECRET || process.env.SESSION_SECRET));

// After a failed connection, wait before trying again so a database outage
// slows pages by one timeout rather than by one per request.
const RETRY_AFTER_MS = 30_000;
let lastFailure = 0;

export async function getCms(): Promise<Payload | null> {
  if (!cmsConfigured()) return null;
  if (Date.now() - lastFailure < RETRY_AFTER_MS) return null;
  try {
    return await getPayload({ config });
  } catch (error) {
    lastFailure = Date.now();
    console.error('[cms] The admin database is unavailable; using built-in content.', error);
    return null;
  }
}

async function fromCms<T>(read: (cms: Payload) => Promise<T>, fallback: T | (() => Promise<T>)): Promise<T> {
  const useFallback = () => (typeof fallback === 'function' ? (fallback as () => Promise<T>)() : fallback);
  const cms = await getCms();
  if (!cms) return useFallback();
  try {
    return await read(cms);
  } catch (error) {
    console.error('[cms] Read failed; using built-in content.', error);
    return useFallback();
  }
}

/* ---- Images ---- */

export type SiteImage = { src: string | StaticImageData; alt: string };

export function mediaImage(media: number | Media | null | undefined, size?: 'card' | 'large'): SiteImage | undefined {
  if (!media || typeof media !== 'object') return undefined;
  const url = (size && media.sizes?.[size]?.url) || media.url;
  return url ? { src: url, alt: media.alt } : undefined;
}

/* ---- Site settings: contact details, menus, closing band ---- */

const text = (value: string | null | undefined, fallback: string) => value?.trim() || fallback;

/** What every page shares. Anything left empty in the admin falls back to the value the site ships with. */
// Asked for by the layout and by several sections of a page; read once per request.
export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  const defaults = defaultSiteSettings;

  const settings = await fromCms<SiteSettingsData>(async (cms) => {
    const doc = await cms.findGlobal({ slug: 'site-settings', depth: 0 });
    // Before the first-run seed has filled it in, the global is empty.
    if (!doc.phone) return defaults;
    const links = (items: { label: string; href: string }[] | null | undefined) =>
      (items ?? []).map(({ label, href }) => ({ label, href: href.trim() }));
    return {
      phone: text(doc.phone, defaults.phone),
      email: text(doc.email, defaults.email),
      bookingMethod: doc.bookingMethod === 'form' ? 'form' : 'calendly',
      booking: text(doc.booking, defaults.booking),
      linkedin: text(doc.linkedin, defaults.linkedin),
      linkedinLabel: text(doc.linkedinLabel, defaults.linkedinLabel),
      // A menu emptied on purpose stays empty; one never set uses the starting menu.
      primaryNav: doc.primaryNav ? links(doc.primaryNav) : defaults.primaryNav,
      resourcesLabel: text(doc.resourcesLabel, defaults.resourcesLabel),
      resourcesNav: doc.resourcesNav ? links(doc.resourcesNav) : defaults.resourcesNav,
      headerCta: {
        label: text(doc.headerCta?.label, defaults.headerCta.label),
        href: text(doc.headerCta?.href, defaults.headerCta.href),
      },
      tagline: text(doc.tagline, defaults.tagline),
      descriptor: doc.descriptor?.trim() ?? defaults.descriptor,
      footerColumns: doc.footerColumns
        ? doc.footerColumns.map((column) => ({ title: column.title, links: links(column.links) }))
        : defaults.footerColumns,
      closing: {
        title: text(doc.closing?.title, defaults.closing.title),
        body: doc.closing?.body?.trim() ?? defaults.closing.body,
        ctaLabel: text(doc.closing?.ctaLabel, defaults.closing.ctaLabel),
        ctaHref: text(doc.closing?.ctaHref, defaults.closing.ctaHref),
      },
    };
  }, defaults);

  return withScheduling(settings);
});

/* ---- Pages ---- */

export type SitePage = {
  slug: string;
  title: string;
  seo: { title?: string; fullTitle?: boolean; description?: string; hidden?: boolean };
  layout: PageSection[];
  updatedAt?: string;
  /** True while showing changes that have not been published. */
  draft?: boolean;
};

const SYSTEM_PAGES = new Set<string>(SYSTEM_PAGE_SLUGS);

function toSitePage(doc: Page, draft: boolean): SitePage {
  return {
    slug: doc.slug,
    title: doc.title,
    seo: {
      title: doc.seo?.title?.trim() || undefined,
      fullTitle: Boolean(doc.seo?.fullTitle),
      description: doc.seo?.description?.trim() || undefined,
      hidden: Boolean(doc.seo?.hidden),
    },
    layout: doc.layout ?? [],
    updatedAt: doc.updatedAt,
    draft: draft && doc._status !== 'published',
  };
}

/**
 * One page by its address, or null. Visitors get the published page; `draft`
 * (an editor previewing from the admin) gets the latest saved changes.
 *
 * A page that ships with the site is always available: if the admin has no
 * published copy of it — the database is unreachable, or new and not yet
 * loaded — the built-in page is shown.
 */
export const getPage = cache(async (slug: string, draft = false): Promise<SitePage | null> => {
  const fallback = async () => builtInPage(slug) ?? null;

  return fromCms(async (cms) => {
    const { docs } = await cms.find({
      collection: 'pages',
      where: draft
        ? { slug: { equals: slug } }
        : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
      draft,
      depth: 1,
      limit: 1,
    });
    return docs[0] ? toSitePage(docs[0], draft) : fallback();
  }, fallback);
});

/** Every published page's address and last change — for the sitemap and for pre-building pages. */
export async function getPageIndex(): Promise<{ slug: string; updatedAt?: string; system: boolean; hidden: boolean }[]> {
  const fallback = builtInPages.map(({ slug }) => ({ slug, system: true, hidden: false }));

  return fromCms(async (cms) => {
    const { docs } = await cms.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      select: { slug: true, updatedAt: true, seo: { hidden: true } },
      depth: 0,
      pagination: false,
    });
    const found = docs.map((doc) => ({
      slug: doc.slug,
      updatedAt: doc.updatedAt as string | undefined,
      system: SYSTEM_PAGES.has(doc.slug),
      hidden: Boolean(doc.seo?.hidden),
    }));
    // The site's own pages exist whether or not the admin holds a copy of them.
    const missing = fallback.filter((page) => !found.some((doc) => doc.slug === page.slug));
    // The site's own pages in their usual order, then pages added since, by address.
    const order = (slug: string) => {
      const index = (SYSTEM_PAGE_SLUGS as readonly string[]).indexOf(slug);
      return index === -1 ? SYSTEM_PAGE_SLUGS.length : index;
    };
    return [...found, ...missing].sort((a, b) => order(a.slug) - order(b.slug) || a.slug.localeCompare(b.slug));
  }, fallback);
}

/* ---- Client quotes ---- */

export type SiteTestimonial = {
  id: string;
  pathway: string;
  quote: string;
  attribution: string;
  company?: string;
};

/** `includeHidden` is for the design preview only. */
export async function getTestimonials(includeHidden = false): Promise<SiteTestimonial[]> {
  const fallback = builtInTestimonials
    .filter((item) => includeHidden || item.approved)
    .map((item, index) => ({ id: `built-in-${index}`, ...item }));

  return fromCms(async (cms) => {
    const { docs } = await cms.find({
      collection: 'testimonials',
      where: includeHidden ? {} : { visible: { equals: true } },
      sort: 'order',
      limit: 20,
    });
    return docs.map((doc) => ({
      id: String(doc.id),
      pathway: doc.pathway,
      quote: doc.quote,
      attribution: doc.attribution,
      company: doc.company ?? undefined,
    }));
  }, fallback);
}

/* ---- Speaking engagements ---- */

/** A video that plays on the page. `aspect` is the picture's width over its height. */
export type SiteClip = { src: string; poster?: string; aspect: number };

export type SiteEngagement = {
  id: string;
  organization: string;
  title?: string;
  type: CmsEngagement['type'];
  date?: string;
  /** The organization's own website. */
  website?: string;
  /** A clip hosted elsewhere, opened in a new tab. */
  mediaUrl?: string;
  /** A clip shipped with the site, played on the card. */
  clip?: SiteClip;
  photo?: SiteImage;
  logo?: SiteImage;
  featured: boolean;
};

// Photos, logos and clips shipped with the site are named by address (see lib/speaking.ts).
const eventPhoto = (src: string, organization: string): SiteImage => ({
  src,
  alt: `David Shavzin speaking: ${organization}`,
});

const orgLogo = (src: string, organization: string): SiteImage => ({ src, alt: `${organization} logo` });

function bundledClip(src: string | null | undefined): SiteClip | undefined {
  if (!src) return undefined;
  const known = bundledClips[src];
  const [width, height] = known?.picture ?? [16, 9];
  return { src, poster: known?.poster, aspect: width / height };
}

export async function getEngagements(): Promise<SiteEngagement[]> {
  const fallback: SiteEngagement[] = builtInEngagements
    .filter((item) => item.approved)
    .map((item) => ({
      id: item.id,
      organization: item.organization,
      title: item.title,
      type: item.type,
      date: item.date,
      website: item.website,
      mediaUrl: item.mediaUrl,
      clip: bundledClip(item.clip),
      photo: item.photo ? eventPhoto(item.photo, item.organization) : undefined,
      logo: item.logo ? orgLogo(item.logo, item.organization) : undefined,
      featured: item.featured,
    }));

  return fromCms(async (cms) => {
    const { docs } = await cms.find({
      collection: 'engagements',
      where: { visible: { equals: true } },
      // Newest first; entries without a date keep the order they were added in.
      sort: ['-date', 'createdAt'],
      depth: 1,
      limit: 200,
    });
    return docs.map((doc) => ({
      id: String(doc.id),
      organization: doc.organization,
      title: doc.title ?? undefined,
      type: doc.type,
      date: doc.date ? doc.date.slice(0, 10) : undefined,
      website: doc.website ?? undefined,
      mediaUrl: doc.mediaUrl ?? undefined,
      clip: bundledClip(doc.bundledClip),
      // An upload in the admin always wins over what shipped with the site.
      photo:
        mediaImage(doc.photo, 'card') ??
        (doc.bundledPhoto ? eventPhoto(doc.bundledPhoto, doc.organization) : undefined),
      logo:
        mediaImage(doc.logo, 'card') ??
        (doc.bundledLogo ? orgLogo(doc.bundledLogo, doc.organization) : undefined),
      featured: Boolean(doc.featured),
    }));
  }, fallback);
}

/* ---- Self-assessment ---- */

export type SiteAssessment = { statements: string[]; bands: AssessmentBand[] };

export async function getAssessment(): Promise<SiteAssessment> {
  const fallback: SiteAssessment = { statements: [...assessmentStatements], bands: DEFAULT_BANDS };

  return fromCms(async (cms) => {
    const global = await cms.findGlobal({ slug: 'assessment' });
    const statements = (global.statements ?? []).map((item) => item.text).filter(Boolean);
    const bands = (global.bands ?? []).map((band) => ({
      label: band.label,
      minPercent: band.minPercent,
      message: band.message,
    }));
    // An empty list in the admin would leave the page with nothing to ask.
    return statements.length && bands.length ? { statements, bands } : fallback;
  }, fallback);
}

/* ---- Leads ---- */

export type NewLead = Omit<Lead, 'id' | 'status' | 'notes' | 'updatedAt' | 'createdAt'>;

/**
 * Stores a lead in the admin. Returns false when no database is available,
 * in which case the caller logs the submission so it is not lost silently.
 */
export async function createLead(lead: NewLead): Promise<boolean> {
  const cms = await getCms();
  if (!cms) return false;
  try {
    await cms.create({ collection: 'leads', data: { ...lead, status: 'new' } });
    return true;
  } catch (error) {
    console.error('[cms] Could not store the lead.', error);
    return false;
  }
}

/* ---- Blog ---- */

export type SiteTopic = { name: string; slug: string };

export type SitePostImage = { src: string; alt: string; width?: number; height?: number };

export type SitePostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  /** Publish date, ISO. */
  date: string;
  topics: SiteTopic[];
  image?: SitePostImage;
  featured: boolean;
};

export type SitePost = SitePostSummary & {
  content: Post['content'];
  author: string;
  /** Reading time in whole minutes. */
  minutes: number;
  updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
};

/** How many posts the blog page shows before "Load more". */
export const POSTS_PER_PAGE = 12;

// Visitors only ever see published posts whose date has arrived.
const published = (): Where[] => [
  { _status: { equals: 'published' } },
  { publishedAt: { less_than_equal: new Date().toISOString() } },
];

// Everything a card needs, without loading each post's full text.
const SUMMARY_FIELDS = {
  title: true,
  slug: true,
  excerpt: true,
  publishedAt: true,
  featured: true,
  topics: true,
  featuredImage: true,
  bundledImage: true,
  bundledImageWidth: true,
  bundledImageHeight: true,
  searchText: true,
} as const;

type PostFields = Pick<
  Post,
  | 'title'
  | 'slug'
  | 'excerpt'
  | 'publishedAt'
  | 'featured'
  | 'topics'
  | 'featuredImage'
  | 'bundledImage'
  | 'bundledImageWidth'
  | 'bundledImageHeight'
  | 'searchText'
>;

function postImage(doc: PostFields): SitePostImage | undefined {
  const media = doc.featuredImage;
  if (media && typeof media === 'object') {
    const large = media.sizes?.large;
    if (large?.url) return { src: large.url, alt: media.alt, width: large.width ?? undefined, height: large.height ?? undefined };
    if (media.url) return { src: media.url, alt: media.alt, width: media.width ?? undefined, height: media.height ?? undefined };
  }
  if (doc.bundledImage) {
    return {
      src: doc.bundledImage,
      // Imported images illustrate the post; its title, right beside them, describes it.
      alt: '',
      width: doc.bundledImageWidth ?? undefined,
      height: doc.bundledImageHeight ?? undefined,
    };
  }
  return undefined;
}

function toSummary(doc: PostFields): SitePostSummary {
  // In the order set on the post: the first is its main topic, shown on its card.
  const topics = (doc.topics ?? [])
    .filter((topic): topic is Topic => typeof topic === 'object' && topic !== null)
    .map(({ name, slug }) => ({ name, slug }));
  return {
    slug: doc.slug,
    title: doc.title,
    // A post saved without an excerpt uses its opening words.
    excerpt: doc.excerpt?.trim() || summarise(bodyText(doc)),
    date: doc.publishedAt,
    topics,
    image: postImage(doc),
    featured: Boolean(doc.featured),
  };
}

// searchText holds "title, excerpt, body"; the summary wants the body alone.
function bodyText(doc: PostFields): string {
  const text = doc.searchText ?? '';
  const lead = [doc.title, doc.excerpt].filter(Boolean).join('\n');
  return lead && text.startsWith(lead) ? text.slice(lead.length) : text;
}

/* The same data from the imported snapshot, for when no database is connected. */

function snapshotSummary(post: SnapshotPost, blog: BlogSnapshot): SitePostSummary {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.publishedAt,
    topics: post.topics.flatMap((slug) => {
      const topic = blog.topics.find((item) => item.slug === slug);
      return topic ? [{ name: topic.name, slug }] : [];
    }),
    image: post.image ? { ...post.image, alt: '' } : undefined,
    featured: post.featured,
  };
}

function snapshotPost(post: SnapshotPost, blog: BlogSnapshot): SitePost {
  return {
    ...snapshotSummary(post, blog),
    content: post.content as Post['content'],
    author: 'David Shavzin',
    minutes: readingMinutes(richTextToPlain(post.content)),
  };
}

const searchWords = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);

/** Topics that have at least one published post, in their set order. */
export async function getTopics(): Promise<SiteTopic[]> {
  return fromCms(
    async (cms) => {
      const [topics, posts] = await Promise.all([
        cms.find({ collection: 'topics', sort: 'order', limit: 200, depth: 0 }),
        cms.find({
          collection: 'posts',
          where: { and: published() },
          select: { topics: true },
          depth: 0,
          pagination: false,
        }),
      ]);
      const inUse = new Set(posts.docs.flatMap((post) => post.topics ?? []).map((topic) => (typeof topic === 'object' ? topic.id : topic)));
      return topics.docs.filter((topic) => inUse.has(topic.id)).map(({ name, slug }) => ({ name, slug }));
    },
    async () => {
      const blog = await loadBlogSnapshot();
      return (blog?.topics ?? []).map(({ name, slug }) => ({ name, slug }));
    },
  );
}

export type PostQuery = {
  /** A topic's slug. */
  topic?: string;
  /** Search words; a post must contain all of them. */
  q?: string;
  limit?: number;
  /** Posts to leave out, by address: the featured ones, shown separately above the list. */
  excludeSlugs?: string[];
};

/** Published posts, newest first. */
export async function getPosts({ topic, q, limit = POSTS_PER_PAGE, excludeSlugs = [] }: PostQuery = {}): Promise<{
  posts: SitePostSummary[];
  total: number;
}> {
  const words = q ? searchWords(q) : [];

  return fromCms(
    async (cms) => {
      const where: Where[] = published();
      if (topic) {
        const found = await cms.find({ collection: 'topics', where: { slug: { equals: topic } }, limit: 1, depth: 0 });
        if (!found.docs.length) return { posts: [], total: 0 };
        where.push({ topics: { in: [found.docs[0].id] } });
      }
      // One condition per word, so every word must appear somewhere in the post.
      for (const word of words) where.push({ searchText: { like: word } });
      if (excludeSlugs.length) where.push({ slug: { not_in: excludeSlugs } });

      const result = await cms.find({
        collection: 'posts',
        where: { and: where },
        sort: '-publishedAt',
        select: SUMMARY_FIELDS,
        depth: 1,
        limit,
      });
      return { posts: result.docs.map(toSummary), total: result.totalDocs };
    },
    async () => {
      const blog = await loadBlogSnapshot();
      if (!blog) return { posts: [], total: 0 };
      const matches = blog.posts
        .filter((post) => !topic || post.topics.includes(topic))
        .filter((post) => !excludeSlugs.includes(post.slug))
        .filter((post) => {
          if (!words.length) return true;
          const text = `${post.title}\n${post.excerpt}\n${richTextToPlain(post.content)}`.toLowerCase();
          return words.every((word) => text.includes(word));
        })
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
      return { posts: matches.slice(0, limit).map((post) => snapshotSummary(post, blog)), total: matches.length };
    },
  );
}

/** "2026-12-20" for a moment, in the site's own time zone. */
const dayInAtlanta = (iso: string) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date(iso));

/**
 * The articles that lead the blog page: those chosen on the admin's Blog front page
 * screen, in its order, then — when "Fill empty slots" is on — the newest posts.
 * A chosen post is skipped while it is unpublished or scheduled, and once the day
 * set in "Feature until" has passed.
 */
export async function getFeaturedPosts(limit = 3): Promise<SitePostSummary[]> {
  return fromCms(
    async (cms) => {
      const front = await cms.findGlobal({ slug: 'blog-front-page', depth: 0 });
      const today = dayInAtlanta(new Date().toISOString());
      const ids = (front.slots ?? [])
        .filter((slot) => !slot.pinUntil || dayInAtlanta(slot.pinUntil) >= today)
        .map((slot) => (slot.post && typeof slot.post === 'object' ? slot.post.id : slot.post))
        .filter((id): id is number => id != null)
        .slice(0, limit);

      const chosen = ids.length
        ? (
            await cms.find({
              collection: 'posts',
              where: { and: [...published(), { id: { in: ids } }] },
              select: SUMMARY_FIELDS,
              depth: 1,
              limit: ids.length,
            })
          ).docs.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
        : [];

      const fillWithNewest = front.fillWithNewest ?? true;
      const missing = limit - chosen.length;
      const newest =
        fillWithNewest && missing > 0
          ? (
              await cms.find({
                collection: 'posts',
                where: { and: [...published(), ...(chosen.length ? [{ id: { not_in: chosen.map((post) => post.id) } }] : [])] },
                sort: '-publishedAt',
                select: SUMMARY_FIELDS,
                depth: 1,
                limit: missing,
              })
            ).docs
          : [];

      return [...chosen, ...newest].map(toSummary);
    },
    async () => {
      // Without the admin: the imported posts marked featured, then the newest.
      const blog = await loadBlogSnapshot();
      if (!blog) return [];
      const newestFirst = [...blog.posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
      const chosen = newestFirst.filter((post) => post.featured).slice(0, limit);
      const rest = newestFirst.filter((post) => !chosen.includes(post)).slice(0, limit - chosen.length);
      return [...chosen, ...rest].map((post) => snapshotSummary(post, blog));
    },
  );
}

/** One published post by its address, or null. */
export async function getPost(slug: string): Promise<SitePost | null> {
  return fromCms(
    async (cms) => {
      const result = await cms.find({
        collection: 'posts',
        where: { and: [...published(), { slug: { equals: slug } }] },
        depth: 1,
        limit: 1,
      });
      const doc = result.docs[0];
      if (!doc) return null;
      return {
        ...toSummary(doc),
        content: doc.content,
        author: doc.author?.trim() || 'David Shavzin',
        minutes: readingMinutes(richTextToPlain(doc.content)),
        updatedAt: doc.updatedAt,
        seoTitle: doc.seo?.title?.trim() || undefined,
        seoDescription: doc.seo?.description?.trim() || undefined,
      };
    },
    async () => {
      const blog = await loadBlogSnapshot();
      const post = blog?.posts.find((item) => item.slug === slug);
      return blog && post ? snapshotPost(post, blog) : null;
    },
  );
}

/** Every published post's address and last change — for the sitemap and for pre-building pages. */
export async function getPostIndex(): Promise<{ slug: string; updatedAt: string }[]> {
  return fromCms(
    async (cms) => {
      const result = await cms.find({
        collection: 'posts',
        where: { and: published() },
        select: { slug: true, updatedAt: true },
        depth: 0,
        pagination: false,
      });
      return result.docs.map((doc) => ({ slug: doc.slug, updatedAt: doc.updatedAt }));
    },
    async () => {
      const blog = await loadBlogSnapshot();
      return (blog?.posts ?? []).map((post) => ({ slug: post.slug, updatedAt: post.publishedAt }));
    },
  );
}

/** Up to `limit` other posts sharing a topic with this one, newest first, topped up with the latest posts. */
export async function getRelatedPosts(post: SitePostSummary, limit = 3): Promise<SitePostSummary[]> {
  const picked: SitePostSummary[] = [];
  const add = (candidates: SitePostSummary[]) => {
    for (const candidate of candidates) {
      if (picked.length >= limit) return;
      if (candidate.slug !== post.slug && !picked.some((item) => item.slug === candidate.slug)) picked.push(candidate);
    }
  };
  for (const topic of post.topics) {
    if (picked.length >= limit) break;
    add((await getPosts({ topic: topic.slug, limit: limit + 1 })).posts);
  }
  if (picked.length < limit) add((await getPosts({ limit: limit + 1 })).posts);
  return picked;
}

/** The latest posts in full, for the RSS feed. */
export async function getFeedPosts(limit = 20): Promise<SitePost[]> {
  return fromCms(
    async (cms) => {
      const result = await cms.find({
        collection: 'posts',
        where: { and: published() },
        sort: '-publishedAt',
        depth: 1,
        limit,
      });
      return result.docs.map((doc) => ({
        ...toSummary(doc),
        content: doc.content,
        author: doc.author?.trim() || 'David Shavzin',
        minutes: 0,
        updatedAt: doc.updatedAt,
      }));
    },
    async () => {
      const blog = await loadBlogSnapshot();
      if (!blog) return [];
      return [...blog.posts]
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .slice(0, limit)
        .map((post) => snapshotPost(post, blog));
    },
  );
}
