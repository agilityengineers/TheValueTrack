import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArrowLink from '@/components/ArrowLink';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';
import ConversationBand from '@/components/ConversationBand';
import PostBody from '@/components/PostBody';
import PostCard, { formatPostDate } from '@/components/PostCard';
import { SYSTEM_PAGE_SLUGS } from '@/lib/builtIn';
import { getPageIndex, getPost, getPostIndex, getRelatedPosts } from '@/lib/cms';
import { images, routes, siteUrl } from '@/lib/site';
import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';

// A blog post — or a page added in the admin. Both live at the top level of the
// address. Posts are there (getonthevaluetrack.com/your-company-is-losing-value/)
// because that is exactly where the previous site had them, so every existing
// link and search result keeps working; a new page made under Pages takes the
// address it is given. The admin stops the two from sharing one.
//
// The pages the site ships with have route files of their own and never reach
// this one.
const SYSTEM_PAGES = new Set<string>(SYSTEM_PAGE_SLUGS);

// Pages are built ahead of time and refreshed from the admin at most every five
// minutes; publishing or editing a post there refreshes its page at once.
export const revalidate = 300;

export async function generateStaticParams() {
  const [posts, pages] = await Promise.all([getPostIndex(), getPageIndex()]);
  return [...posts, ...pages.filter((page) => !page.system)].map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return SYSTEM_PAGES.has(slug) ? {} : cmsPageMetadata(slug);
  const description = post.seoDescription ?? post.excerpt;
  return {
    title: post.seoTitle ?? post.title,
    description,
    alternates: { canonical: `/${post.slug}/` },
    openGraph: {
      type: 'article',
      title: post.seoTitle ?? post.title,
      description,
      url: `/${post.slug}/`,
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: post.image ? [{ url: post.image.src, width: post.image.width, height: post.image.height }] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    // Not a post: a page from the admin, or nothing. ("/home/" is not an address; the home page is "/".)
    if (SYSTEM_PAGES.has(slug)) notFound();
    return <CmsPage slug={slug} />;
  }

  const related = await getRelatedPosts(post);
  const { image } = post;
  // Square and upright pictures are shown smaller, so they do not fill the screen.
  const upright = Boolean(image?.width && image.height && image.width / image.height < 1.25);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription ?? post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    mainEntityOfPage: `${siteUrl}/${post.slug}/`,
    author: { '@type': 'Person', name: post.author, url: `${siteUrl}${routes.about}` },
    publisher: {
      '@type': 'Organization',
      name: 'The Value Track',
      logo: { '@type': 'ImageObject', url: `${siteUrl}${images.logo.src}` },
    },
    ...(image ? { image: [image.src.startsWith('http') ? image.src : `${siteUrl}${image.src}`] } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Serialized from the post's own fields; "<" is escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <article>
        <header className="border-b border-line bg-navy-tint">
          <div className="mx-auto max-w-shell px-6 py-12 desk:py-[68px]">
            <nav aria-label="Breadcrumb" className={`mb-5 ${eyebrowClass}`}>
              {/* Inline, so a long topic name wraps like a sentence on a phone. */}
              <ol className="leading-[1.9]">
                <li className="inline">
                  <Link href={routes.blog} className="underline-offset-4 hover:underline">
                    Blog
                  </Link>
                </li>
                {post.topics[0] && (
                  <li className="inline">
                    <span aria-hidden className="mx-3 text-muted">
                      /
                    </span>
                    <Link
                      href={`${routes.blog}?topic=${post.topics[0].slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {post.topics[0].name}
                    </Link>
                  </li>
                )}
              </ol>
            </nav>
            <h1 className="max-w-[900px] text-balance font-display text-[clamp(30px,4.2vw,46px)] font-bold leading-[1.14] tracking-[-0.01em] text-ink">
              {post.title}
            </h1>
            {/* One line on a wide screen; author above date on a phone, so no separator is left dangling. */}
            <p className="mt-6 flex flex-col gap-x-3 gap-y-1 text-[16px] sm:flex-row">
              <span>
                By <span className="font-semibold text-ink">{post.author}</span>
              </span>
              <span aria-hidden className="hidden sm:inline">
                ·
              </span>
              <span className="flex gap-x-3">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden>·</span>
                <span>{post.minutes} min read</span>
              </span>
            </p>
          </div>
        </header>

        <div className="bg-white">
          <div className="mx-auto grid max-w-shell gap-x-[72px] gap-y-14 px-6 py-12 desk:grid-cols-[minmax(0,1fr)_300px] desk:py-16">
            <div className="min-w-0 max-w-[760px]">
              {image && (
                <figure className={`mb-11 ${upright ? 'max-w-[460px]' : ''}`}>
                  {image.width && image.height ? (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      priority
                      sizes={upright ? '(min-width: 520px) 460px, 100vw' : '(min-width: 981px) 760px, 100vw'}
                      className="h-auto w-full rounded"
                    />
                  ) : (
                    <div className="relative aspect-[16/9] overflow-hidden rounded">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        priority
                        sizes="(min-width: 981px) 760px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </figure>
              )}

              <PostBody content={post.content} />

              {post.topics.length > 0 && (
                <footer className="mt-12 border-t border-line pt-7">
                  <h2 className="mb-4 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Filed under
                  </h2>
                  <ul className="flex flex-wrap gap-2.5">
                    {post.topics.map((topic) => (
                      <li key={topic.slug}>
                        <Link
                          href={`${routes.blog}?topic=${topic.slug}`}
                          className="inline-flex rounded-full bg-brand-tint px-4 py-2 font-display text-[14px] font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
                        >
                          {topic.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </footer>
              )}
            </div>

            <aside aria-label="About the author" className="desk:pt-1">
              <div className="rounded border border-line bg-navy-tint px-7 py-8 desk:sticky desk:top-[132px]">
                <Image
                  src={images.davidHeadshot}
                  alt=""
                  width={84}
                  height={84}
                  className="mb-5 h-[84px] w-[84px] rounded-full object-cover object-top"
                />
                <p className="mb-1 font-display text-[12.5px] font-semibold uppercase tracking-[0.18em] text-brand">
                  About the author
                </p>
                <p className="mb-3 font-display text-[19px] font-semibold text-ink">David Shavzin</p>
                <p className="mb-5 text-[15px] leading-[1.7]">
                  David brings 12 years of corporate M&amp;A, finance and operations experience and more than
                  25 years advising business owners.
                </p>
                <ArrowLink href={routes.about}>About The Value Track</ArrowLink>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-line bg-navy-tint py-[72px]">
          <div className="mx-auto max-w-shell px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div>
                <p className={`mb-4 ${eyebrowClass}`}>Keep reading</p>
                <h2 id="related-heading" className={h2}>
                  Related articles
                </h2>
              </div>
              <ArrowLink href={routes.blog}>All articles</ArrowLink>
            </div>
            <ul className="grid gap-7 sm:grid-cols-2 desk:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <PostCard post={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ConversationBand />
    </>
  );
}
