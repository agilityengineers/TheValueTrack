import Image from 'next/image';
import type { SiteEngagement } from '@/lib/cms';
import { images } from '@/lib/site';
import { ExternalLinkIcon } from './icons';

function formatDate(date: string) {
  const [year, month] = date.split('-').map(Number);
  if (!year) return date;
  if (!month) return String(year);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// One appearance. Every card is complete whatever media exists for it; the
// visual is chosen in this order: a photo from the event, the organization's
// logo, then David's headshot. A clip, when there is one, is linked from the
// card. The fallback is the plain headshot, not the podium photo: that one
// shows another organization's signage, which would mislabel the event.
export default function EngagementCard({ engagement }: { engagement: SiteEngagement }) {
  const { organization, title, type, date, mediaUrl, photo, logo } = engagement;
  const showLogo = !photo && Boolean(logo);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded border border-line bg-white">
      <div className={`relative aspect-[16/10] ${showLogo ? 'bg-white' : 'bg-navy-tint'}`}>
        <Image
          src={photo?.src ?? logo?.src ?? images.davidHeadshot}
          alt={photo?.alt ?? (showLogo ? (logo?.alt ?? `${organization} logo`) : '')}
          fill
          sizes="(min-width: 981px) 380px, 100vw"
          className={showLogo ? 'object-contain p-8' : photo ? 'object-cover' : 'object-cover object-[center_22%]'}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.1em] text-ink shadow-form">
          {type}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-7 py-7">
        <h3 className="mb-2 font-display text-[20px] font-semibold leading-snug text-ink">
          {organization}
        </h3>
        <p className="text-[15.5px] leading-[1.7]">{title}</p>
        {(date || mediaUrl) && (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-5 text-[14px]">
            {date && <time dateTime={date}>{formatDate(date)}</time>}
            {mediaUrl && (
              <a
                href={mediaUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 font-display font-semibold text-brand hover:text-brand-dark"
              >
                Watch or listen
                <ExternalLinkIcon size={12} />
                <span className="sr-only">
                  : {organization} (opens in a new tab)
                </span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
