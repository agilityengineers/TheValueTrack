'use client';

import { useState } from 'react';
import type { SiteEngagement } from '@/lib/cms';
import { ENGAGEMENT_TYPES, ENGAGEMENT_TYPE_LABELS, type EngagementType } from '@/lib/speaking';
import EngagementCard from './EngagementCard';

type Filter = 'All' | EngagementType;

// The appearances it is given, newest first, with a filter per type (deck
// slide 39). Only the types that actually have entries get a filter button.
export default function SpeakingCatalog({ engagements }: { engagements: SiteEngagement[] }) {
  const [filter, setFilter] = useState<Filter>('All');

  const sorted = [...engagements].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  const types = ENGAGEMENT_TYPES.filter((type) => sorted.some((item) => item.type === type));
  const filters: Filter[] = ['All', ...types];
  const shown = filter === 'All' ? sorted : sorted.filter((item) => item.type === filter);

  return (
    <>
      {filters.length > 2 && (
        <div role="group" aria-label="Filter appearances by type" className="mb-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className="cursor-pointer rounded-full border border-line bg-white px-5 py-2 font-display text-[14px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
            >
              {item === 'All' ? 'All' : ENGAGEMENT_TYPE_LABELS[item]}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-7 sm:grid-cols-2 desk:grid-cols-3">
        {shown.map((engagement) => (
          <li key={engagement.id}>
            <EngagementCard engagement={engagement} />
          </li>
        ))}
      </ul>
    </>
  );
}
