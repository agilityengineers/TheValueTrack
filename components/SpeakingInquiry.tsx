import { SPEAKING_FORMATS } from '@/lib/contact';
import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';
import Chips from './Chips';
import ContactForm from './ContactForm';

// The speaking inquiry: a short invitation beside the form (deck slide 40). The
// pills are the formats the form itself offers. Edited in the admin as a
// "Speaking inquiry form" section.
export default function SpeakingInquiry({
  id,
  anchor = 'inquire',
  eyebrow,
  title,
  body,
  formTitle,
  phoneNumber,
}: {
  id: string;
  anchor?: string;
  eyebrow?: string | null;
  title: string;
  body?: string | null;
  formTitle: string;
  phoneNumber?: string;
}) {
  return (
    <section id={anchor} aria-labelledby={id} className="bg-navy-tint py-24">
      <div className="mx-auto grid max-w-shell items-start gap-x-14 gap-y-12 px-6 desk:grid-cols-2">
        <div data-reveal>
          {eyebrow && <p className={`mb-[18px] ${eyebrowClass}`}>{eyebrow}</p>}
          <h2 id={id} className={`mb-6 ${h2}`}>
            {title}
          </h2>
          {body && <p className="mb-7 max-w-[480px] text-[17px] leading-[1.8]">{body}</p>}
          <Chips items={[...SPEAKING_FORMATS]} className="[&>li]:bg-white [&>li]:ring-1 [&>li]:ring-line" />
          {/* TODO: add the speaker biography and headshot downloads here once David
              supplies the files (deck slide 40). His one-sheet is linked under the talks. */}
        </div>
        <div
          data-reveal
          className="rounded-md border border-line bg-white px-8 py-9 shadow-form sm:px-9 sm:py-10"
        >
          <h3 className="mb-6 font-display text-[22px] font-semibold text-ink">{formTitle}</h3>
          <ContactForm mode="speaking" phoneNumber={phoneNumber} />
        </div>
      </div>
    </section>
  );
}
