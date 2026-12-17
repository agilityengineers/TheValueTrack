import Link from 'next/link';
import { btnOnDark } from '@/lib/styles';

const TONES = {
  navy: 'bg-navy',
  green: 'bg-brand',
} as const;

// The one solid band on an inner page: a closing headline and a single button.
// Green by default so it stays distinct from the navy footer directly below it.
export default function CtaBand({
  id,
  title,
  body,
  cta,
  tone = 'green',
}: {
  id: string;
  title: string;
  body?: string;
  /** `external` opens another site in a new tab. */
  cta: { label: string; href: string; external?: boolean };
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
        {cta.external ? (
          <a href={cta.href} target="_blank" rel="noopener" className={`shrink-0 ${btnOnDark}`}>
            {cta.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Link href={cta.href} className={`shrink-0 ${btnOnDark}`}>
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  );
}
