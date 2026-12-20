import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';

// Eyebrow, headline and one supporting line — the opening of most sections.
export default function SectionHeading({
  id,
  eyebrow,
  title,
  sub,
  align = 'center',
}: {
  id: string;
  eyebrow?: string | null;
  title: string;
  sub?: string | null;
  align?: 'center' | 'left';
}) {
  return (
    <div
      data-reveal
      className={`mb-[52px] max-w-[720px] ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className={`mb-4 ${eyebrowClass}`}>{eyebrow}</p>}
      <h2 id={id} className={`text-balance ${h2}`}>
        {title}
      </h2>
      {sub && <p className="mt-[18px] text-[17px] leading-[1.75]">{sub}</p>}
    </div>
  );
}
