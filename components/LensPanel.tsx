import { eyebrowOnDark } from '@/lib/styles';

// A navy panel listing three short term-and-detail pairs, as in the deck's
// "Buyer's lens" and "Before you respond" panels.
export default function LensPanel({
  title,
  items,
}: {
  title: string;
  items: { term: string; detail: string }[];
}) {
  return (
    <div className="on-dark w-full rounded-md bg-navy px-9 py-10 text-white shadow-badge">
      <p className={`mb-7 ${eyebrowOnDark} !text-[12px]`}>{title}</p>
      <dl className="flex flex-col gap-6">
        {items.map(({ term, detail }) => (
          <div key={term} className="border-l-2 border-brand-light pl-5">
            <dt className="font-display text-[20px] font-semibold leading-snug">{term}</dt>
            <dd className="mt-1 text-[15.5px] leading-[1.5] text-navy-light">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
