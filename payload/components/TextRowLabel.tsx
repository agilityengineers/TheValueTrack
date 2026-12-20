'use client';

import { useRowLabel } from '@payloadcms/ui';

type Row = Record<string, unknown> & { cta?: { label?: string | null } | null };

const KEYS = ['title', 'question', 'term', 'label', 'text', 'name'] as const;

// Names each row of a list by its own words — "2 · Transferability" — so a
// collapsed list reads like a table of contents rather than "Card 02".
export function TextRowLabel() {
  const { data, rowNumber } = useRowLabel<Row>();
  const text = KEYS.map((key) => data?.[key]).find((value) => typeof value === 'string' && value.trim()) as string | undefined;
  const extra = typeof data?.value === 'string' && data.value ? ` — ${data.value}` : '';

  return (
    <span className="tvt-row-label">
      <strong>{(rowNumber ?? 0) + 1}</strong>
      {text ? `${text}${extra}` : <em>Empty</em>}
    </span>
  );
}
