import type { Metadata } from 'next';
import Form from 'next/form';
import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import PageHero from '@/components/PageHero';
import PostCard from '@/components/PostCard';
import { getFeaturedPosts, getPosts, getSiteSettings, getTopics, POSTS_PER_PAGE } from '@/lib/cms';
import { routes } from '@/lib/site';
import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';

// The blog (deck slides 45–47): David's own writing. The three articles chosen on the
// admin's Blog front page lead (lib/cms.ts getFeaturedPosts); below
// them every post, latest first, narrowed by topic or by a search of the full text.
//
//   /blog/                          everything
//   /blog/?topic=business-valuation one topic (old /category/… addresses land here)
//   /blog/?q=earn-out               a search
//   /blog/?show=24                  after "Load more"

type Search = Record<string, string | string[] | undefined>;

const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.trim() || undefined;

function blogHref({ topic, q, show }: { topic?: string; q?: string; show?: number }) {
  const params = new URLSearchParams();
  if (topic) params.set('topic', topic);
  if (q) params.set('q', q);
  if (show && show > POSTS_PER_PAGE) params.set('show', String(show));
  const query = params.toString();
  return query ? `${routes.blog}?${query}` : routes.blog;
}

async function readSearch(searchParams: Promise<Search>) {
  const params = await searchParams;
  const topics = await getTopics();
  // An unknown topic (a mistyped or retired address) simply shows everything.
  const topic = topics.find((item) => item.slug === one(params.topic));
  const q = one(params.q)?.slice(0, 80);
  const asked = Number(one(params.show)) || POSTS_PER_PAGE;
  const show = Math.min(Math.max(POSTS_PER_PAGE, Math.ceil(asked / POSTS_PER_PAGE) * POSTS_PER_PAGE), 600);
  return { topics, topic, q, show };
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<Search> }): Promise<Metadata> {
  const { topic, q } = await readSearch(searchParams);
  return {
    title: topic ? `${topic.name} | Blog` : 'Business Value & Exit Insights',
    description: topic
      ? `Articles on ${topic.name.toLowerCase()} from The Value Track.`
      : 'Practical ideas on business value and ownership transitions.',
    alternates: {
      canonical: blogHref({ topic: topic?.slug }),
      types: { 'application/rss+xml': '/feed/' },
    },
    // Search results are not pages worth listing in a search engine.
    ...(q ? { robots: { index: false, follow: true } } : {}),
  };
}

const chip =
  'inline-flex items-center rounded-full border px-4 py-2 font-display text-[14px] font-semibold transition-colors';
const chipIdle = 'border-line bg-white text-ink hover:border-brand hover:text-brand';
const chipActive = 'border-brand bg-brand text-white';

export default async function BlogPage({ searchParams }: { searchParams: Promise<Search> }) {
  const { topics, topic, q, show } = await readSearch(searchParams);
  const filtered = Boolean(topic || q);

  // The front page's articles lead the unfiltered page, and are then left out of the list beneath.
  const featured = filtered ? [] : await getFeaturedPosts();
  const { posts, total } = await getPosts({
    topic: topic?.slug,
    q,
    limit: show,
    excludeSlugs: featured.map((post) => post.slug),
  });

  const noun = total === 1 ? 'article' : 'articles';
  const summary = filtered
    ? `${total} ${noun}${q ? ` matching “${q}”` : ''}${topic ? ` in ${topic.name}` : ''}`
    : `${total + featured.length} articles`;

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Ideas for building value and creating options."
        intro="Practical perspectives from The Value Track."
      />

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="bg-white pt-[72px]">
          <div className="mx-auto max-w-shell px-6">
            <h2 id="featured-heading" className={`mb-8 ${eyebrowClass}`}>
              Featured
            </h2>
            <ul className="grid gap-7 sm:grid-cols-2 desk:grid-cols-3">
              {featured.map((post) => (
                <li key={post.slug} data-reveal>
                  <PostCard post={post} priority />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="library" aria-labelledby="library-heading" className="bg-white py-[72px]">
        <div className="mx-auto max-w-shell px-6">
          <div className="mb-8 flex flex-col gap-x-10 gap-y-7 desk:flex-row desk:items-end desk:justify-between">
            <div>
              <p className={`mb-4 ${eyebrowClass}`}>Library</p>
              <h2 id="library-heading" className={h2}>
                Explore by topic
              </h2>
            </div>

            <Form action={routes.blog} scroll={false} role="search" className="flex w-full max-w-[440px] gap-2">
              {topic && <input type="hidden" name="topic" value={topic.slug} />}
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                name="q"
                defaultValue={q}
                // Without a key the box would keep old text after "Clear".
                key={q ?? ''}
                maxLength={80}
                placeholder="Search articles"
                className="min-w-0 flex-1 rounded-[3px] border border-line-input bg-white px-4 py-3 text-[16px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#7b8597] focus:border-brand focus:shadow-[0_0_0_3px_rgba(17,94,48,0.16)]"
              />
              <button
                type="submit"
                className="rounded-sm bg-navy px-5 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-navy-dark"
              >
                Search
              </button>
            </Form>
          </div>

          <nav aria-label="Topics" className="mb-9">
            <ul className="flex flex-wrap gap-2.5">
              <li>
                <Link
                  href={blogHref({ q })}
                  scroll={false}
                  aria-current={topic ? undefined : 'true'}
                  className={`${chip} ${topic ? chipIdle : chipActive}`}
                >
                  All topics
                </Link>
              </li>
              {topics.map((item) => {
                const active = item.slug === topic?.slug;
                return (
                  <li key={item.slug}>
                    <Link
                      href={blogHref({ topic: item.slug, q })}
                      scroll={false}
                      aria-current={active ? 'true' : undefined}
                      className={`${chip} ${active ? chipActive : chipIdle}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-4 text-[15px]">
            <p role="status">
              <span className="font-semibold text-ink">{summary}</span>
              {filtered && (
                <>
                  {' · '}
                  <Link href={routes.blog} scroll={false} className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark">
                    Clear
                  </Link>
                </>
              )}
            </p>
            <p>Latest first</p>
          </div>

          {posts.length > 0 ? (
            <ul className="grid gap-7 sm:grid-cols-2 desk:grid-cols-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-md border border-line bg-navy-tint px-8 py-10">
              <h3 className="mb-2 font-display text-[21px] font-semibold text-ink">No articles found</h3>
              <p className="text-[16.5px] leading-[1.75]">
                Try a different word or topic, or{' '}
                <Link href={routes.blog} scroll={false} className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark">
                  see every article
                </Link>
                .
              </p>
            </div>
          )}

          {total > posts.length && (
            <div className="mt-12 text-center">
              <Link
                href={blogHref({ topic: topic?.slug, q, show: show + POSTS_PER_PAGE })}
                scroll={false}
                className="inline-flex items-center justify-center rounded-sm border-2 border-brand px-8 py-3.5 font-display text-[13.5px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:bg-brand hover:text-white"
              >
                Load more
                <span className="sr-only"> articles ({total - posts.length} more)</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Deck slide 47. The newsletter itself is not yet decided (LinkedIn or an email list),
          so the band points to where David already publishes rather than collecting addresses. */}
      <CtaBand
        id="stay-heading"
        title="Stay on The Value Track."
        body="Practical ideas on business value, ownership transitions and the decisions that shape your future."
        cta={{ label: 'Follow on LinkedIn', href: (await getSiteSettings()).linkedin }}
      />
    </>
  );
}
