import { getTestimonials } from '@/lib/cms';
import { eyebrowOnDark } from '@/lib/styles';
import { QuoteIcon } from './icons';

// Deck slide 11. Client quotes are managed in the admin (Client quotes; the
// headline is the page's own "Client quotes" section) and
// the section renders nothing until one is marked "Show on website", so no
// unapproved endorsement is ever published.
// `preview` shows every quote regardless — used only by /preview/client-quotes/.
export default async function Testimonials({
  preview = false,
  title = 'What owners value about working with us',
  id = 'testimonials-heading',
}: {
  preview?: boolean;
  title?: string;
  id?: string;
}) {
  const visible = await getTestimonials(preview);
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby={id} className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-shell px-6 py-[84px]">
        <h2
          id={id}
          data-reveal
          className="mx-auto mb-12 max-w-[720px] text-balance text-center font-display text-h2 text-white"
        >
          {title}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-7">
          {visible.map(({ id, pathway, quote, attribution, company }) => (
            <figure
              key={id}
              data-reveal
              className="flex flex-col rounded border border-white/15 bg-white/[0.06] px-9 py-10"
            >
              <QuoteIcon className="mb-5 text-brand-light" />
              <p className={`mb-4 ${eyebrowOnDark} !text-[12px]`}>{pathway}</p>
              <blockquote className="mb-7">
                <p className="font-display text-quote font-medium text-white">“{quote}”</p>
              </blockquote>
              <figcaption className="mt-auto text-[14px] leading-[1.6] text-navy-light">
                <span className="block font-semibold text-white">{attribution}</span>
                {company}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
