import type { IconName } from '@/lib/builtIn';
import { eyebrow } from '@/lib/styles';
import { NamedIcon } from './icons';

export type PanelItem = { term: string; detail?: string | null; icon?: IconName | null };

const TONES = {
  // On a white section: soft blue card, white icon circles.
  tint: { card: 'bg-navy-tint', circle: 'bg-white' },
  // On a soft blue or green section: white card, soft green icon circles.
  white: { card: 'bg-white', circle: 'bg-brand-tint' },
} as const;

// A light card of key points, each with an icon — "Strategy through execution"
// (deck slide 31) beside the firm's description on the home page and in the
// About page's opening.
export default function StrengthsCard({
  title,
  items,
  tone = 'tint',
}: {
  title?: string | null;
  items: PanelItem[];
  tone?: keyof typeof TONES;
}) {
  const { card, circle } = TONES[tone];

  return (
    <div className={`w-full max-w-[440px] rounded-md border border-line px-9 py-10 ${card}`}>
      {title && <p className={`mb-7 ${eyebrow} !text-[12px]`}>{title}</p>}
      <dl className="flex flex-col gap-6">
        {items.map(({ icon, term, detail }) => (
          <div key={term} className="flex items-center gap-4">
            {icon && (
              <span
                className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-brand ${circle}`}
              >
                <NamedIcon name={icon} size={24} />
              </span>
            )}
            <div>
              <dt className="font-display text-[18px] font-semibold text-ink">{term}</dt>
              {detail && <dd className="text-[15px] leading-[1.5] text-body">{detail}</dd>}
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
