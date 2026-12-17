import type { Payload } from 'payload';
import { assessmentStatements, DEFAULT_BANDS } from '../lib/assessment';
import { loadBlogSnapshot } from '../lib/blogSnapshot';

// First-run content. Runs when the admin starts against a database: anything
// not yet loaded is loaded once, and the SeedState global records it so it is
// never loaded again — even if the content is later deleted on purpose.

const ENGAGEMENTS = [
  {
    organization: 'Vistage',
    title: 'Value growth, valuation and exit readiness.',
    // The logo shown on the previous site's speaking page.
    bundledLogo: '/images/speaking/vistage-logo.jpg',
  },
  {
    organization: 'National Salon Suites Conference',
    title: 'Exit Strategy and What It’s Worth.',
  },
  {
    organization: 'Atlanta Airport Chamber',
    title: 'What’s Keeping Your Business from Growing?',
  },
];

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

type SeedKey = 'topics' | 'engagements' | 'testimonials' | 'assessment';

export async function seedIfNeeded(payload: Payload) {
  const state = await payload.findGlobal({ slug: 'seed-state' });
  const done = (key: SeedKey) => Boolean(state[key]);
  const mark = (key: SeedKey) =>
    payload.updateGlobal({ slug: 'seed-state', data: { [key]: true }, context });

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
    for (const engagement of ENGAGEMENTS) {
      await payload.create({
        collection: 'engagements',
        data: { ...engagement, type: 'Speaking', featured: true, visible: true },
        context,
      });
    }
    await mark('engagements');
    payload.logger.info(`Seeded ${ENGAGEMENTS.length} speaking engagements.`);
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
