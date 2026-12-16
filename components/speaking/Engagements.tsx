import Image from 'next/image';
import { featured } from '@/lib/speaking';
import LogoWall from './LogoWall';
import VideoClip from './VideoClip';

const KICKER_CLASS = 'mb-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted';
const TITLE_CLASS = 'font-display text-[19px] font-semibold leading-[1.35] text-ink';
const BLURB_CLASS = 'mt-2 text-[15px] leading-[1.7]';
const MEDIA_LINK_CLASS =
  'block overflow-hidden rounded transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card';

function SiteLink({ href, label, name }: { href: string; label: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3.5 inline-flex items-center gap-[7px] font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-mint transition-all hover:gap-[11px]"
    >
      {label} <span aria-hidden>→</span>
      <span className="sr-only">
        — {name} (opens in a new tab)
      </span>
    </a>
  );
}

export default function Engagements() {
  const { nssc, miec, podcast } = featured;

  return (
    <section id="engagements" className="mx-auto max-w-shell px-6 py-24">
      <div data-reveal className="mx-auto mb-[58px] max-w-[680px] text-center">
        <p className="mb-4 font-display text-[13px] font-semibold uppercase tracking-[0.24em] text-mint">
          Engagements &amp; Media
        </p>
        <h2 className="mb-[18px] text-balance font-display text-h2 text-ink">
          On stage, on camera, and on the air.
        </h2>
        <p className="text-balance text-base leading-[1.75]">
          A look at David in action — with conference audiences, entrepreneurs, and podcast
          listeners.
        </p>
      </div>

      {/* Column widths follow each asset's aspect ratio, so the three line up
          at one height on desktop without cropping any of them. */}
      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-[561fr_667fr] desk:grid-cols-[561fr_667fr_1003fr]">
        <article data-reveal>
          <VideoClip
            src={nssc.video}
            poster={nssc.poster}
            title="David Shavzin on stage at the National Salon Suites Conference"
          />
          <div className="mt-5">
            <p className={KICKER_CLASS}>{nssc.kicker}</p>
            <h3 className={TITLE_CLASS}>{nssc.name}</h3>
            <p className={BLURB_CLASS}>{nssc.blurb}</p>
            <SiteLink href={nssc.href} label={nssc.linkLabel} name={nssc.name} />
          </div>
        </article>

        <article data-reveal>
          <a
            href={miec.href}
            target="_blank"
            rel="noopener noreferrer"
            className={MEDIA_LINK_CLASS}
          >
            <Image
              src={miec.photo}
              alt={miec.photoAlt}
              placeholder="blur"
              sizes="(min-width: 981px) 320px, (min-width: 640px) 54vw, calc(100vw - 48px)"
              className="h-auto w-full"
            />
            <span className="sr-only"> — visit the MIEC website (opens in a new tab)</span>
          </a>
          <div className="mt-5">
            <p className={KICKER_CLASS}>{miec.kicker}</p>
            <h3 className={TITLE_CLASS}>{miec.name}</h3>
            <p className={BLURB_CLASS}>{miec.blurb}</p>
            <SiteLink href={miec.href} label={miec.linkLabel} name={miec.name} />
          </div>
        </article>

        <article
          data-reveal
          className="sm:col-span-2 sm:grid sm:grid-cols-2 sm:items-center sm:gap-7 desk:col-span-1 desk:block"
        >
          <a
            href={podcast.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${MEDIA_LINK_CLASS} relative aspect-[702/700]`}
          >
            {/* The artwork has a thin transparent strip on its right edge;
                anchoring left inside a 702:700 frame trims exactly that. */}
            <Image
              src={podcast.cover}
              alt={podcast.coverAlt}
              fill
              placeholder="blur"
              sizes="(min-width: 981px) 490px, (min-width: 640px) 46vw, calc(100vw - 48px)"
              className="object-cover object-left"
            />
            <span className="sr-only"> — listen to the episode (opens in a new tab)</span>
          </a>
          <div className="mt-5 sm:mt-0 desk:mt-5">
            <p className={KICKER_CLASS}>{podcast.kicker}</p>
            <h3 className={TITLE_CLASS}>{podcast.name}</h3>
            <p className={BLURB_CLASS}>{podcast.blurb}</p>
            <SiteLink href={podcast.href} label={podcast.linkLabel} name={podcast.show} />
          </div>
        </article>
      </div>

      <LogoWall />
    </section>
  );
}
