import type { IconName } from '@/lib/builtIn';
import { NamedIcon } from './icons';

// A strip of short facts under the hero: an icon, a label in small capitals and
// the fact itself. Edited in the admin as a "Facts strip" section.
export default function Stats({ items }: { items: { icon?: IconName | null; label: string; value: string }[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-label="The Value Track at a glance" className="border-b border-line bg-navy-tint">
      <dl className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-8 px-6 py-12">
        {items.map(({ icon, label, value }) => (
          <div key={label} className="flex items-center gap-4">
            <NamedIcon name={icon} size={42} className="shrink-0 text-brand" />
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</dt>
              <dd className="font-display text-2xl font-bold text-ink">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
