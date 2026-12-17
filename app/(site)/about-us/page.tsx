import type { Metadata } from 'next';
import Image from 'next/image';
import ConversationBand from '@/components/ConversationBand';
import InfoCards from '@/components/InfoCards';
import PageHero from '@/components/PageHero';
import SplitSection from '@/components/SplitSection';
import StrengthsCard from '@/components/StrengthsCard';
import ArrowLink from '@/components/ArrowLink';
import { ExternalLinkIcon, LinkedInIcon } from '@/components/icons';
import { images, links, routes } from '@/lib/site';
import { eyebrow, h2, textLink } from '@/lib/styles';

export const metadata: Metadata = {
  title: { absolute: 'About The Value Track' },
  description: 'Meet the firm and its collaborative advisory approach.',
  alternates: { canonical: '/about-us/' },
};

// About — deck slides 31–34. The firm first, then David.
const ADVISORY_TEAM = [
  {
    term: 'Business & transaction',
    detail: 'Strategy, value growth, exit planning and M&A',
  },
  {
    term: 'Legal & tax',
    detail: 'Transaction counsel, accounting and tax structuring',
  },
  {
    term: 'Personal & financial',
    detail: 'Financial, estate and family planning',
  },
  {
    term: 'Business consultants',
    detail: 'Marketing, operations, AI and technology',
  },
];

// Service scenarios, not claims of completed client results (deck slide 34 notes).
const LIFECYCLE_SCENARIOS = [
  {
    title: 'Growth',
    copy: 'Build management depth and reduce owner dependence.',
  },
  {
    title: 'Succession',
    copy: 'Evaluate family or management succession options.',
  },
  {
    title: 'Exit',
    copy: 'Prepare for a transaction and compare deal structures.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Strategic thinking. Practical execution."
        intro="Founded in 2000, The Value Track is a boutique value growth and exit advisory firm based in the Atlanta area. We help privately held business owners build value and navigate ownership transitions, combining strategic consulting with hands-on M&A experience."
        cta={{ label: 'Get to know our approach', href: '#advisory-team' }}
        aside={
          <div className="flex justify-center desk:justify-end">
            <StrengthsCard tone="white" />
          </div>
        }
      />

      {/* Founder: a round headshot beside his name and bio, like an author
          card. On phones the photo sits beside the name and the bio runs
          full width beneath. */}
      <section aria-labelledby="founder-heading" className="bg-white py-24">
        <div
          data-reveal
          className="mx-auto grid max-w-[900px] grid-cols-[auto_1fr] gap-x-6 gap-y-6 px-6 sm:gap-x-10"
        >
          <div className="relative size-[120px] shrink-0 overflow-hidden rounded-full shadow-card ring-2 ring-brand-light ring-offset-[6px] sm:row-span-2 sm:size-[200px]">
            <Image
              src={images.davidHeadshot}
              alt="David Shavzin"
              fill
              placeholder="blur"
              sizes="(min-width: 640px) 200px, 120px"
              className="object-cover object-top"
            />
          </div>

          <div className="self-center sm:self-end">
            <p className={`mb-[18px] ${eyebrow}`}>Founder</p>
            <h2 id="founder-heading" className={`text-balance ${h2}`}>
              David Shavzin
            </h2>
          </div>

          <div className="col-span-2 sm:col-span-1 sm:col-start-2">
            <p className="text-[17px] leading-[1.8]">
              David brings 12 years of corporate M&amp;A, finance and operations experience and more
              than 25 years advising business owners. He co-founded XPX Atlanta and served as its
              president, and is a past president of IMC Georgia.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-4">
              <ArrowLink href={routes.speaking}>Explore speaking and media</ArrowLink>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener"
                className={`${textLink} !inline-flex items-center gap-2`}
              >
                <LinkedInIcon size={16} />
                Connect on LinkedIn
                <ExternalLinkIcon size={12} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <SplitSection
        id="advisory-team-heading"
        anchor="advisory-team"
        eyebrow="Advisory Team"
        title="Better outcomes require the right team."
        body="We work collaboratively with your existing advisors and help identify additional expertise when needed."
        image={images.advisoryTeam}
        imageAlt="Business owners and advisors in discussion around a table"
        background="green"
      >
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {ADVISORY_TEAM.map(({ term, detail }) => (
            <div key={term} className="border-l-2 border-brand pl-4">
              <dt className="font-display text-[17px] font-semibold leading-snug text-ink">{term}</dt>
              <dd className="mt-1 text-[15px] leading-[1.6]">{detail}</dd>
            </div>
          ))}
        </dl>
      </SplitSection>

      <InfoCards
        id="experience-heading"
        eyebrow="Experience"
        title="Experience across the business lifecycle."
        sub="Examples of the decisions we help owners navigate."
        cards={LIFECYCLE_SCENARIOS}
      />
      <ConversationBand />
    </>
  );
}
