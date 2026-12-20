import { h2 } from '@/lib/styles';
import { ChevronDownIcon } from './icons';

export type FaqGroup = {
  /** Optional in-page anchor for links straight to the group. */
  id?: string | null;
  title: string;
  items: { question: string; answer: string }[];
};

// Expandable questions, grouped. Built on <details>, so each one opens with a
// click, a tap or the keyboard and needs no script.
// Edited in the admin as a "Questions and answers" section.
export default function FaqList({ groups }: { groups: FaqGroup[] }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto flex max-w-[920px] flex-col gap-[72px] px-6">
        {groups.map(({ id, title, items }) => (
          <div key={title} id={id ?? undefined} data-reveal>
            <h2 className={`mb-7 text-balance ${h2} !text-[clamp(24px,3vw,32px)]`}>{title}</h2>
            <div className="border-t border-line">
              {items.map(({ question, answer }) => (
                <details key={question} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] font-display text-[18.5px] font-semibold leading-snug text-ink transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {question}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand transition-transform duration-200 group-open:rotate-180">
                      <ChevronDownIcon size={16} />
                    </span>
                  </summary>
                  <p className="max-w-[760px] whitespace-pre-line pb-7 pr-14 text-[17px] leading-[1.8]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
