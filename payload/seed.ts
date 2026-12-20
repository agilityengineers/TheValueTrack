import type { Payload } from 'payload';
import { assessmentStatements, DEFAULT_BANDS } from '../lib/assessment';
import { loadBlogSnapshot } from '../lib/blogSnapshot';
import { builtInPages } from '../lib/pages/builtIn';
import { defaultSiteSettings } from '../lib/siteDefaults';
import { FRONT_PAGE_SLOTS } from './globals/BlogFrontPage';
import { engagements as startingEngagements, type Engagement } from '../lib/speaking';

// First-run content. Runs when the admin starts against a database: anything
// not yet loaded is loaded once, and the SeedState global records it so it is
// never loaded again — even if the content is later deleted on purpose.

// The starting engagements are the list in lib/speaking.ts — the same list the
// page shows when no database is connected.
const engagementData = (item: Engagement) => ({
  organization: item.organization,
  title: item.title,
  type: item.type,
  // A year and month alone ("2026-10") is stored as the first of that month.
  date: item.date ? (item.date.length === 7 ? `${item.date}-01` : item.date) : undefined,
  website: item.website,
  mediaUrl: item.mediaUrl,
  bundledPhoto: item.photo,
  bundledLogo: item.logo,
  bundledClip: item.clip,
  featured: item.featured,
  visible: item.approved,
});

// The three engagements the first version of the site loaded, by organization.
// On a database that already has them, only their missing details are filled in.
const FIRST_ENGAGEMENTS = new Set(['Vistage', 'National Salon Suites Conference', 'Atlanta Airport Chamber']);

// The details added to the starting engagements after the first version.
const ADDED_DETAILS = ['website', 'bundledPhoto', 'bundledLogo', 'bundledClip'] as const;

// The two quotes on the previous home page, word for word. They stay hidden
// until someone ticks "Show on website".
const TESTIMONIALS = [
  {
    pathway: 'Value growth' as const,
    quote:
      'The Value Track team brings so much. The work they do is immensely valuable and gives me an executable plan that keeps the end in mind. And the trust - the listening, the engagement - with their whole team is really high.',
    attribution: 'E.S., Owner & Value Track Client',
    company: 'Professional Services Firm',
  },
  {
    pathway: 'Business exit' as const,
    quote:
      'David and the team negotiated non-stop, allowing me to bring in new business. Even after we had a firm offer, they were able to increase the sale price based on the value of these additional client contracts.',
    attribution: 'J.D., Owner & Value Track Client',
    company: 'Commercial Cleaning Company',
  },
];

// Seeding must not try to refresh page caches: there is no web request.
const context = { disableRevalidate: true };

type SeedKey =
  | 'topics'
  | 'engagements'
  | 'engagementMedia'
  | 'testimonials'
  | 'assessment'
  | 'frontPage'
  | 'siteSettings';

export async function seedIfNeeded(payload: Payload) {
  const state = await payload.findGlobal({ slug: 'seed-state' });
  const done = (key: SeedKey) => Boolean(state[key]);
  const mark = (key: SeedKey) =>
    payload.updateGlobal({ slug: 'seed-state', data: { [key]: true }, context });

  if (!done('siteSettings')) {
    await payload.updateGlobal({ slug: 'site-settings', data: defaultSiteSettings, context });
    await mark('siteSettings');
    payload.logger.info('Seeded the site settings: contact details, menus and closing band.');
  }

  await seedPages(payload, state.pageSlugs);

  if (!done('assessment')) {
    await payload.updateGlobal({
      slug: 'assessment',
      data: {
        statements: assessmentStatements.map((text) => ({ text })),
        bands: DEFAULT_BANDS.map(({ label, minPercent }) => ({ label, minPercent })),
      },
      context,
    });
    await mark('assessment');
    payload.logger.info('Seeded the self-assessment statements.');
  }

  if (!done('engagements')) {
    for (const engagement of startingEngagements) {
      await payload.create({ collection: 'engagements', data: engagementData(engagement), context });
    }
    await mark('engagements');
    await mark('engagementMedia');
    payload.logger.info(`Seeded ${startingEngagements.length} speaking engagements.`);
  } else if (!done('engagementMedia')) {
    await addEngagementMedia(payload);
    await mark('engagementMedia');
  }

  if (!done('testimonials')) {
    for (const [index, testimonial] of TESTIMONIALS.entries()) {
      await payload.create({
        collection: 'testimonials',
        data: { ...testimonial, visible: false, order: index + 1 },
        context,
      });
    }
    await mark('testimonials');
    payload.logger.info(`Seeded ${TESTIMONIALS.length} client quotes (hidden).`);
  }

  await seedBlog(payload, done('topics'), () => mark('topics'), state.postSlugs);

  if (!done('frontPage')) {
    await seedFrontPage(payload);
    await mark('frontPage');
  }
}

/**
 * Loads the pages the site ships with (lib/pages/builtIn.ts) into Pages, each
 * published as it stands. Like the posts they are tracked one by one, by
 * address: a page added to the built-in list later is loaded the next time the
 * site starts, and one already loaded is never touched again, so nothing an
 * editor has changed is overwritten.
 */
async function seedPages(payload: Payload, loadedSlugs: unknown) {
  const loaded = new Set(Array.isArray(loadedSlugs) ? (loadedSlugs as string[]) : []);
  const pending = builtInPages.filter((page) => !loaded.has(page.slug));
  if (!pending.length) return;

  let created = 0;
  for (const page of pending) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
      draft: true,
      depth: 0,
    });
    if (!existing.totalDocs) {
      await payload.create({
        collection: 'pages',
        data: {
          title: page.title,
          slug: page.slug,
          seo: page.seo,
          layout: page.layout,
          // Marks it as one of the site's own pages: its address is fixed and it cannot be deleted.
          system: true,
          _status: 'published',
        },
        // Lets these pages take the addresses reserved for them.
        context: { ...context, seedingPages: true },
      });
      created += 1;
    }
    loaded.add(page.slug);
  }

  await payload.updateGlobal({ slug: 'seed-state', data: { pageSlugs: [...loaded] }, context });
  payload.logger.info(`Seeded ${created} pages from the site's built-in content.`);
}

/**
 * Carries the "Featured" tick boxes over to the Blog front page screen, once:
 * the posts that led the blog page before it existed become its rows, in the
 * order they were shown (newest first). A front page already set is left alone.
 */
async function seedFrontPage(payload: Payload) {
  const front = await payload.findGlobal({ slug: 'blog-front-page', depth: 0 });
  if (front.slots?.length) return;

  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      and: [
        { featured: { equals: true } },
        { _status: { equals: 'published' } },
        { publishedAt: { less_than_equal: new Date().toISOString() } },
      ],
    },
    sort: '-publishedAt',
    limit: FRONT_PAGE_SLOTS,
    depth: 0,
  });
  if (!docs.length) return;

  await payload.updateGlobal({
    slug: 'blog-front-page',
    data: { slots: docs.map((post) => ({ post: post.id })), fillWithNewest: true },
    context,
  });
  payload.logger.info(`Moved ${docs.length} featured posts to the Blog front page.`);
}

/**
 * Brings a database loaded by the first version of the site up to the current
 * starting engagements, once. That version loaded three engagements with no
 * websites and one logo. Here each of those still in the admin gets the details
 * it lacks — nothing an editor entered is changed, and one deleted since is not
 * brought back — and the engagements added to the list afterwards are created.
 */
async function addEngagementMedia(payload: Payload) {
  let updated = 0;
  let created = 0;

  for (const engagement of startingEngagements) {
    const data = engagementData(engagement);
    const { docs } = await payload.find({
      collection: 'engagements',
      where: { organization: { equals: engagement.organization } },
      limit: 1,
      depth: 0,
    });
    const existing = docs[0];

    if (existing) {
      // A picture uploaded in the admin is the editor's choice, so it keeps showing.
      const hasOwnPicture = Boolean(existing.photo || existing.logo);
      const missing = Object.fromEntries(
        ADDED_DETAILS.filter((key) => {
          if (existing[key] || !data[key]) return false;
          return !(hasOwnPicture && (key === 'bundledPhoto' || key === 'bundledLogo'));
        }).map((key) => [key, data[key]]),
      );
      if (Object.keys(missing).length) {
        await payload.update({ collection: 'engagements', id: existing.id, data: missing, context });
        updated += 1;
      }
    } else if (!FIRST_ENGAGEMENTS.has(engagement.organization)) {
      await payload.create({ collection: 'engagements', data, context });
      created += 1;
    }
  }

  payload.logger.info(
    `Speaking engagements: added details to ${updated} and loaded ${created} more.`,
  );
}

/**
 * Loads the blog imported from the WordPress site. Topics are loaded once. Posts
 * are tracked one by one, so running the import again later (to pick up posts
 * written on the old site in the meantime) adds only the new ones.
 */
async function seedBlog(
  payload: Payload,
  topicsDone: boolean,
  markTopics: () => Promise<unknown>,
  loadedSlugs: unknown,
) {
  const blog = await loadBlogSnapshot();
  if (!blog) return;

  if (!topicsDone) {
    for (const topic of blog.topics) {
      const existing = await payload.find({ collection: 'topics', where: { slug: { equals: topic.slug } }, limit: 1 });
      if (!existing.totalDocs) await payload.create({ collection: 'topics', data: topic, context });
    }
    await markTopics();
    payload.logger.info(`Seeded ${blog.topics.length} blog topics.`);
  }

  const loaded = new Set(Array.isArray(loadedSlugs) ? (loadedSlugs as string[]) : []);
  const pending = blog.posts.filter((post) => !loaded.has(post.slug));
  if (!pending.length) return;

  const topics = await payload.find({ collection: 'topics', limit: 200 });
  const topicId = new Map(topics.docs.map((topic) => [topic.slug, topic.id]));
  let created = 0;

  // Oldest first, so the newest post is also the most recently created.
  for (const post of [...pending].reverse()) {
    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
      limit: 1,
      draft: true,
    });
    if (!existing.totalDocs) {
      await payload.create({
        collection: 'posts',
        data: {
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          publishedAt: post.publishedAt,
          featured: post.featured,
          topics: post.topics.map((slug) => topicId.get(slug)).filter((id) => id !== undefined),
          bundledImage: post.image?.src,
          bundledImageWidth: post.image?.width,
          bundledImageHeight: post.image?.height,
          // The snapshot is produced by the editor's own converter.
          content: post.content as never,
          _status: 'published',
        },
        context,
      });
      created += 1;
    }
    loaded.add(post.slug);
  }

  await payload.updateGlobal({ slug: 'seed-state', data: { postSlugs: [...loaded] }, context });
  payload.logger.info(`Seeded ${created} blog posts from the imported site.`);
}
