import type { Metadata } from 'next';
import Chips from '@/components/Chips';
import ContactForm from '@/components/ContactForm';
import InfoCards from '@/components/InfoCards';
import PageHero from '@/components/PageHero';
import SpeakingEngagements from '@/components/SpeakingEngagements';
import { DownloadIcon } from '@/components/icons';
import { SPEAKING_FORMATS } from '@/lib/contact';
import { images } from '@/lib/site';
import { speakingTopics } from '@/lib/speaking';
import { eyebrow, h2, textLink } from '@/lib/styles';

export const metadata: Metadata = {
  title: { absolute: 'David Shavzin | Speaking & Media' },
  description: 'Explore presentations, podcasts and workshops.',
  alternates: { canonical: '/speaking/' },
};

// Refresh from the admin at most every five minutes; edits there also refresh it at once.
export const revalidate = 300;

// Speaking & Media — deck slides 36–40.
export default function SpeakingPage() {
  return (
    <>
      <PageHero
        eyebrow="Speaking & Media"
        title="Practical insights for owners and their advisors."
        intro="David Shavzin speaks on business exit planning, value growth, business valuation and M&A. Drawing on real advisory and transaction experience, he delivers practical insights for owners, executives and their advisors."
        cta={{ label: 'Invite David to speak', href: '#inquire' }}
        image={images.davidSpeaking}
        imageAlt="David Shavzin speaking at a podium at the Morehouse Innovation & Entrepreneurship Center"
        portrait
      />
      <InfoCards
        id="topics-heading"
        eyebrow="Topics"
        title="Topics that matter to business owners."
        sub="Presentations can be tailored to your audience and format."
        cards={speakingTopics}
      />

      {/* Managed in the admin: Speaking engagements. */}
      <SpeakingEngagements />

      <section id="inquire" aria-labelledby="inquire-heading" className="bg-navy-tint py-24">
        <div className="mx-auto grid max-w-shell items-start gap-x-14 gap-y-12 px-6 desk:grid-cols-2">
          <div data-reveal>
            <p className={`mb-[18px] ${eyebrow}`}>Planning an Event</p>
            <h2 id="inquire-heading" className={`mb-6 ${h2}`}>
              Planning an event?
            </h2>
            <p className="mb-7 max-w-[480px] text-[17px] leading-[1.8]">
              For speaking or media inquiries, contact The Value Track.
            </p>
            <Chips
              items={[...SPEAKING_FORMATS]}
              className="[&>li]:bg-white [&>li]:ring-1 [&>li]:ring-line"
            />
            {/* Downloads for event organizers (deck slide 40). The headshot is David's
                default speaking headshot, full size.
                TODO: add the speaker biography and one-sheet once David supplies them. */}
            <p className="mt-8">
              <a
                href={images.davidSpeakingHeadshot.src}
                download="david-shavzin-headshot.jpg"
                className={`${textLink} !inline-flex items-center gap-2`}
              >
                <DownloadIcon />
                Download David’s headshot
              </a>
            </p>
          </div>
          <div
            data-reveal
            className="rounded-md border border-line bg-white px-8 py-9 shadow-form sm:px-9 sm:py-10"
          >
            <h3 className="mb-6 font-display text-[22px] font-semibold text-ink">
              Invite David to speak
            </h3>
            <ContactForm mode="speaking" />
          </div>
        </div>
      </section>
    </>
  );
}
