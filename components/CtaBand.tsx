import { btnOnDark } from '@/lib/styles';
import SmartLink from './SmartLink';

const TONES = {
  navy: 'bg-navy',
  green: 'bg-brand',
} as const;

// The one solid band on an inner page: a closing headline and a single button.
// Green by default so it stays distinct from the navy footer directly below it.
// Edited in the admin as a "Call-to-action band" section.
export default function CtaBand({
  id,
  title,
  body,
  cta,
  tone = 'green',
}: {
  id: string;
  title: string;
  body?: string | null;
  /** A full web address opens in a new tab. */
  cta?: { label: string; href: string };
  tone?: keyof typeof TONES;
}) {
  return (
    <section aria-labelledby={id} className={`on-dark ${TONES[tone]} text-white`}>
      <div
        data-reveal
        className="mx-auto flex max-w-shell flex-col items-start gap-x-14 gap-y-8 px-6 py-[72px] desk:flex-row desk:items-center desk:justify-between"
      >
        <div className="max-w-[720px]">
          <h2 id={id} className="text-balance font-display text-h2 text-white">
            {title}
          </h2>
          {body && <p className="mt-4 text-[17px] leading-[1.75] text-white/90">{body}</p>}
        </div>
        {cta && (
          <SmartLink href={cta.href} className={`shrink-0 ${btnOnDark}`}>
            {cta.label}
          </SmartLink>
        )}
      </div>
    </section>
  );
}
