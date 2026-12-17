import { eyebrow } from '@/lib/styles';
import { BriefcaseIcon, EyeIcon, TargetIcon } from './icons';

// "Strategy through execution" (deck slide 31) — shown beside the firm's
// description on the home page and in the About page's opening.
const STRENGTHS = [
  { icon: BriefcaseIcon, term: 'Experience', detail: 'Finance • operations • M&A' },
  { icon: EyeIcon, term: 'Perspective', detail: 'Think like a buyer' },
  { icon: TargetIcon, term: 'Execution', detail: 'Practical advisory support' },
];

const TONES = {
  // On a white section: soft blue card, white icon circles.
  tint: { card: 'bg-navy-tint', circle: 'bg-white' },
  // On a soft blue section: white card, soft green icon circles.
  white: { card: 'bg-white', circle: 'bg-brand-tint' },
} as const;

export default function StrengthsCard({ tone = 'tint' }: { tone?: keyof typeof TONES }) {
  const { card, circle } = TONES[tone];

  return (
    <div className={`w-full max-w-[440px] rounded-md border border-line px-9 py-10 ${card}`}>
      <p className={`mb-7 ${eyebrow} !text-[12px]`}>Strategy Through Execution</p>
      <dl className="flex flex-col gap-6">
        {STRENGTHS.map(({ icon: Icon, term, detail }) => (
          <div key={term} className="flex items-center gap-4">
            <span
              className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-brand ${circle}`}
            >
              <Icon />
            </span>
            <div>
              <dt className="font-display text-[18px] font-semibold text-ink">{term}</dt>
              <dd className="text-[15px] leading-[1.5] text-body">{detail}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
