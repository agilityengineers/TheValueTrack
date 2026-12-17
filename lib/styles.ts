// Shared class strings for the pieces every section repeats, so buttons,
// eyebrows and text links stay identical across pages.

export const eyebrow =
  'font-display text-[13px] font-semibold uppercase tracking-[0.24em] text-brand';

export const eyebrowOnDark =
  'font-display text-[13px] font-semibold uppercase tracking-[0.24em] text-brand-light';

export const h2 = 'font-display text-h2 text-ink';

const btnBase =
  'inline-flex items-center justify-center gap-2.5 rounded-sm font-display font-semibold uppercase tracking-[0.12em] transition-[background-color,border-color,color,transform] duration-[250ms]';

// Solid green — the one primary action per page.
export const btnPrimary = `${btnBase} bg-brand px-8 py-4 text-[13.5px] text-white hover:-translate-y-0.5 hover:bg-brand-dark`;

// Compact solid green for the header.
export const btnPrimarySmall = `${btnBase} whitespace-nowrap bg-brand px-[18px] py-[13px] text-[12.5px] !tracking-[0.08em] text-white hover:bg-brand-dark`;

// Arrow text link in green (on light backgrounds).
export const textLink =
  'group inline-flex items-center gap-2 font-display font-semibold tracking-[0.04em] text-brand transition-colors hover:text-brand-dark';

export const textLinkArrow = 'transition-transform duration-200 group-hover:translate-x-1';
