import { eyebrowOnDark } from '@/lib/styles';

type Item = { term: string; detail?: string | null };

// A navy panel listing short term-and-detail pairs, as in the deck's "Buyer's
// lens" and "Before you respond" panels. On its own it stacks the pairs; laid
// over the lower edge of a photo (`overlap`) it sets them side by side.
export default function LensPanel({
  title,
  items,
  overlap = false,
}: {
  title?: string | null;
  items: Item[];
  overlap?: boolean;
}) {
  if (overlap) {
    return (
      <div className="on-dark relative mx-4 -mt-12 rounded bg-navy px-7 py-6 text-white shadow-badge sm:mx-7">
        {title && <p className={`mb-4 ${eyebrowOnDark} !text-[12px]`}>{title}</p>}
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
          {items.map(({ term, detail }) => (
            <div key={term} className="border-l-2 border-brand-light pl-3.5">
              <dt className="font-display text-[16.5px] font-semibold leading-snug">{term}</dt>
              {detail && <dd className="mt-0.5 text-[14px] leading-[1.45] text-navy-light">{detail}</dd>}
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className="on-dark w-full rounded-md bg-navy px-9 py-10 text-white shadow-badge">
      {title && <p className={`mb-7 ${eyebrowOnDark} !text-[12px]`}>{title}</p>}
      <dl className="flex flex-col gap-6">
        {items.map(({ term, detail }) => (
          <div key={term} className="border-l-2 border-brand-light pl-5">
            <dt className="font-display text-[20px] font-semibold leading-snug">{term}</dt>
            {detail && <dd className="mt-1 text-[15.5px] leading-[1.5] text-navy-light">{detail}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}
