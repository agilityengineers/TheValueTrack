// Short phrases shown as soft pills, e.g. "Full sale", "Partial sale",
// "Succession". Pills wrap cleanly at any width.
export default function Chips({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-brand-tint px-3.5 py-1.5 font-display text-[14px] font-semibold text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
