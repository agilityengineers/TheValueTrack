import Image from 'next/image';
import Link from 'next/link';
import type { SitePostSummary } from '@/lib/cms';
import { TrendingUpIcon } from './icons';

/** "December 4, 2026" — in Atlanta's time zone, so a post never shows the wrong day. */
export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/New_York',
  });
}

// One post on the blog page: picture, topic, title, summary and date. The whole
// card is the link; the title carries it so screen readers hear the title once.
export default function PostCard({
  post,
  headingLevel: Heading = 'h3',
  priority = false,
}: {
  post: SitePostSummary;
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
}) {
  const topic = post.topics[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded border border-line bg-white transition-shadow duration-300 hover:shadow-card">
      <div className="relative aspect-[16/9] overflow-hidden bg-brand-tint">
        {post.image ? (
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 981px) 390px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-brand">
            <TrendingUpIcon size={44} aria-hidden />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-7 py-7">
        {topic && (
          <p className="mb-3 font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-brand">
            {topic.name}
          </p>
        )}
        <Heading className="mb-3 font-display text-[20px] font-semibold leading-snug text-ink">
          <Link
            href={`/${post.slug}/`}
            className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-brand"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="line-clamp-3 text-[15.5px] leading-[1.7]">{post.excerpt}</p>
        <p className="mt-auto pt-5 text-[14px]">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
      </div>
    </article>
  );
}
