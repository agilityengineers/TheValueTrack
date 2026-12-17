import Link from 'next/link';
import { routes } from '@/lib/site';
import { btnPrimary } from '@/lib/styles';
import ArrowLink from './ArrowLink';
import PageHero from './PageHero';

// Holding page for an address whose full content comes in a later build phase.
// It keeps every navigation link working during review. Each one is replaced
// by the real page before launch; none of them is meant to be published.
export default function PlaceholderPage({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-shell px-6">
          <div
            data-reveal
            className="max-w-[720px] rounded-md border border-line bg-navy-tint px-9 py-10"
          >
            <h2 className="mb-3 font-display text-[24px] font-semibold text-ink">
              This page is being built
            </h2>
            <p className="mb-8 text-[17px] leading-[1.75]">
              It arrives in a later phase of the refresh. In the meantime, the best next step is a
              complimentary 30-minute conversation.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href={routes.contact} className={btnPrimary}>
                Schedule a Conversation
              </Link>
              <ArrowLink href={routes.home}>Back to home</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
