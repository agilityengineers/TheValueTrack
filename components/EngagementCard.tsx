import Image from 'next/image';
import type { SiteEngagement } from '@/lib/cms';
import { images } from '@/lib/site';
import ClipPlayer from './ClipPlayer';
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
// logo, then David's default speaking headshot — a close-up with no
// organization's signage in view, so it never mislabels an event.
//
// Where the organization's website is known, its name and its picture link to
// it. A clip hosted elsewhere is linked from the card; a clip shipped with the
// site plays from a button over the picture.
export default function EngagementCard({ engagement }: { engagement: SiteEngagement }) {
  const { organization, title, type, date, website, mediaUrl, clip, photo, logo } = engagement;
  const showLogo = !photo && Boolean(logo);
  // The link icon stays on the same line as the name's last word.
  const nameStart = organization.slice(0, organization.lastIndexOf(' ') + 1);
  const nameEnd = organization.slice(nameStart.length);

  const picture = (
    <Image
      src={photo?.src ?? logo?.src ?? images.davidSpeakingHeadshot}
      alt={photo?.alt ?? (showLogo ? (logo?.alt ?? `${organization} logo`) : '')}
      fill
      sizes="(min-width: 981px) 380px, (min-width: 640px) 50vw, 100vw"
      className={showLogo ? 'object-contain p-8' : photo ? 'object-cover' : 'object-cover object-[center_8%]'}
    />
  );

  return (
    <article className="flex h-full flex-col overflow-hidden rounded border border-line bg-white">
      <div className={`relative aspect-[16/10] ${showLogo ? 'bg-white' : 'bg-navy-tint'}`}>
        {/* The name below is the link a keyboard reaches; this one is for the pointer. */}
        {website && !clip ? (
          <a href={website} target="_blank" rel="noopener" tabIndex={-1} className="absolute inset-0">
            {picture}
            <span className="sr-only">
              {organization} website (opens in a new tab)
            </span>
          </a>
        ) : (
          picture
        )}
        {clip && <ClipPlayer clip={clip} title={title ? `${organization}: ${title}` : organization} />}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white px-3 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.1em] text-ink shadow-form">
          {type}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-7 py-7">
        <h3 className="font-display text-[20px] font-semibold leading-snug text-ink">
          {website ? (
            <a
              href={website}
              target="_blank"
              rel="noopener"
              className="transition-colors hover:text-brand"
            >
              {nameStart}
              <span className="whitespace-nowrap">
                {nameEnd}
                <ExternalLinkIcon size={13} className="mb-0.5 ml-1.5 inline text-brand" />
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            organization
          )}
        </h3>
        {title && <p className="mt-2 text-[15.5px] leading-[1.7]">{title}</p>}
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
