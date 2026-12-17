'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type BoardLead = {
  id: number;
  name: string;
  company: string | null;
  email: string;
  status: string;
  pathway: string;
  source: string;
  createdAt: string;
  score: string | null;
  hasNotes: boolean;
};

type Option = { label: string; value: string };

const SOURCE_LABELS: Record<string, string> = {
  contact: 'Contact form',
  speaking: 'Speaking inquiry',
  assessment: 'Self-assessment',
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

// Colors come from the admin's own theme variables, so the board follows its
// light and dark modes.
const styles = {
  intro: { margin: '0 0 22px', color: 'var(--theme-elevation-600)' },
  filters: { display: 'flex', flexWrap: 'wrap', gap: 8, margin: '0 0 22px' },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, minmax(210px, 1fr))',
    gap: 14,
    overflowX: 'auto',
    paddingBottom: 24,
    alignItems: 'start',
  },
  column: {
    background: 'var(--theme-elevation-50)',
    border: '1px solid var(--theme-elevation-100)',
    borderRadius: 6,
    padding: 12,
    minHeight: 120,
  },
  columnHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    margin: '2px 2px 12px',
    fontWeight: 600,
  },
  count: { color: 'var(--theme-elevation-500)', fontWeight: 400, fontSize: 13 },
  card: {
    background: 'var(--theme-bg)',
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 5,
    padding: '12px 12px 10px',
    marginBottom: 10,
  },
  name: { display: 'block', fontWeight: 600, fontSize: 15, lineHeight: 1.3, textDecoration: 'none', color: 'inherit' },
  meta: { margin: '3px 0 0', fontSize: 13, lineHeight: 1.45, color: 'var(--theme-elevation-600)' },
  tag: {
    display: 'inline-block',
    margin: '8px 6px 0 0',
    padding: '1px 8px',
    borderRadius: 999,
    fontSize: 12,
    background: 'var(--theme-elevation-100)',
  },
  select: {
    width: '100%',
    marginTop: 10,
    padding: '5px 6px',
    fontSize: 13,
    borderRadius: 4,
    border: '1px solid var(--theme-elevation-200)',
    background: 'var(--theme-input-bg, var(--theme-bg))',
    color: 'inherit',
  },
  empty: { margin: '4px 2px', fontSize: 13, color: 'var(--theme-elevation-400)' },
  error: { margin: '0 0 16px', color: 'var(--theme-error-500)' },
} satisfies Record<string, React.CSSProperties>;

const filterStyle = (active: boolean): React.CSSProperties => ({
  padding: '5px 14px',
  borderRadius: 999,
  fontSize: 13,
  cursor: 'pointer',
  border: '1px solid var(--theme-elevation-200)',
  background: active ? 'var(--theme-elevation-800)' : 'transparent',
  color: active ? 'var(--theme-bg)' : 'inherit',
});

export function LeadsBoardClient({
  leads: initialLeads,
  statuses,
  pathways,
}: {
  leads: BoardLead[];
  statuses: Option[];
  pathways: Option[];
}) {
  const [leads, setLeads] = useState(initialLeads);
  const [pathway, setPathway] = useState<string>('all');
  const [error, setError] = useState('');

  const pathwayLabel = useMemo(
    () => Object.fromEntries(pathways.map(({ label, value }) => [value, label])),
    [pathways],
  );
  // Only offer filters for pathways that have leads.
  const usedPathways = pathways.filter(({ value }) => leads.some((lead) => lead.pathway === value));
  const shown = pathway === 'all' ? leads : leads.filter((lead) => lead.pathway === pathway);

  async function move(id: number, status: string) {
    const previous = leads;
    setError('');
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, status } : lead)));
    try {
      const res = await fetch(`/api/leads/${id}/`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      setLeads(previous);
      setError('That change could not be saved. Please try again.');
    }
  }

  return (
    <>
      <p style={styles.intro}>
        Every message, speaking inquiry and completed self-assessment from the website. Move a lead
        with the menu on its card; open it to read the details and keep notes.
      </p>

      {error && (
        <p role="alert" style={styles.error}>
          {error}
        </p>
      )}

      <div role="group" aria-label="Filter by pathway" style={styles.filters}>
        <button type="button" aria-pressed={pathway === 'all'} onClick={() => setPathway('all')} style={filterStyle(pathway === 'all')}>
          All ({leads.length})
        </button>
        {usedPathways.map(({ label, value }) => (
          <button
            key={value}
            type="button"
            aria-pressed={pathway === value}
            onClick={() => setPathway(value)}
            style={filterStyle(pathway === value)}
          >
            {label} ({leads.filter((lead) => lead.pathway === value).length})
          </button>
        ))}
      </div>

      <div style={styles.board}>
        {statuses.map((status) => {
          const inColumn = shown.filter((lead) => lead.status === status.value);
          return (
            <section key={status.value} aria-label={status.label} style={styles.column}>
              <h2 style={{ ...styles.columnHead, fontSize: 15 }}>
                {status.label} <span style={styles.count}>{inColumn.length}</span>
              </h2>
              {inColumn.length === 0 && <p style={styles.empty}>None</p>}
              {inColumn.map((lead) => (
                <article key={lead.id} style={styles.card}>
                  <Link href={`/admin/collections/leads/${lead.id}/`} style={styles.name}>
                    {lead.name}
                  </Link>
                  {lead.company && <p style={styles.meta}>{lead.company}</p>}
                  <p style={styles.meta}>
                    {SOURCE_LABELS[lead.source] ?? lead.source} · {formatDate(lead.createdAt)}
                  </p>
                  <span style={styles.tag}>{pathwayLabel[lead.pathway] ?? lead.pathway}</span>
                  {lead.score && <span style={styles.tag}>Score {lead.score}</span>}
                  {lead.hasNotes && <span style={styles.tag}>Notes</span>}
                  <label>
                    <span
                      style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
                    >
                      Move {lead.name} to
                    </span>
                    <select
                      value={lead.status}
                      onChange={(event) => move(lead.id, event.target.value)}
                      style={styles.select}
                    >
                      {statuses.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.value === lead.status ? option.label : `Move to: ${option.label}`}
                        </option>
                      ))}
                    </select>
                  </label>
                </article>
              ))}
            </section>
          );
        })}
      </div>
    </>
  );
}
