import { links } from '@/lib/site';
import { btnPrimary } from '@/lib/styles';
import SmartLink from './SmartLink';

// The newsletter invitation at the end of every article. The sign-up form itself
// is hosted by MailerLite and opens in a new tab; its address is in lib/siteDefaults.ts.
export default function NewsletterCard() {
  return (
    <section aria-labelledby="newsletter-heading" className="mt-12 rounded border border-line bg-navy-tint px-7 py-8">
      <h2 id="newsletter-heading" className="mb-3 font-display text-[21px] font-semibold text-ink">
        Stay on The Value Track.
      </h2>
      <p className="mb-6 text-[16.5px] leading-[1.75]">
        Practical ideas on business value, ownership transitions and the decisions that shape your future.
      </p>
      <SmartLink href={links.newsletter} className={btnPrimary}>
        Get the Newsletter
      </SmartLink>
    </section>
  );
}
