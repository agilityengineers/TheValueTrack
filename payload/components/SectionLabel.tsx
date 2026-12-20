'use client';

import { useRowLabel } from '@payloadcms/ui';

type SectionData = Record<string, unknown> & { blockType?: string };

// The names editors see for each kind of section, matching payload/blocks/index.ts.
const KINDS: Record<string, string> = {
  hero: 'Page hero',
  homeHero: 'Home hero',
  split: 'Text and picture',
  cards: 'Cards',
  process: 'Process track',
  stats: 'Facts strip',
  faq: 'Questions and answers',
  founder: 'Person profile',
  richText: 'Free text',
  band: 'Solid band with columns',
  cta: 'Call-to-action band',
  conversation: 'Standard closing band',
  testimonials: 'Client quotes',
  engagements: 'Speaking engagements',
  contact: 'Contact section',
  inquiry: 'Speaking inquiry form',
};

const first = (data: SectionData | undefined, keys: string[]) =>
  keys.map((key) => data?.[key]).find((value): value is string => typeof value === 'string' && value.trim() !== '');

// One line per section of a page: its number, what kind of section it is, and
// its own headline — so a page reads as an outline before any section is opened.
export function SectionLabel() {
  const { data, rowNumber } = useRowLabel<SectionData>();
  const kind = KINDS[data?.blockType ?? ''] ?? 'Section';
  const headline = first(data, ['title', 'headline', 'name', 'featuredTitle', 'formTitle']);
  const count =
    (Array.isArray(data?.cards) && `${data.cards.length} cards`) ||
    (Array.isArray(data?.steps) && `${data.steps.length} steps`) ||
    (Array.isArray(data?.items) && `${data.items.length} facts`) ||
    (Array.isArray(data?.groups) && `${data.groups.length} groups`) ||
    '';

  return (
    <span className="tvt-section-label">
      <span className="tvt-section-label__number">{String((rowNumber ?? 0) + 1).padStart(2, '0')}</span>
      <span className="tvt-section-label__kind">{kind}</span>
      {headline && <span className="tvt-section-label__title">{headline}</span>}
      {!headline && data?.blockType === 'conversation' && (
        <span className="tvt-section-label__title tvt-section-label__title--quiet">worded in Site settings</span>
      )}
      {count && <span className="tvt-section-label__count">{count}</span>}
    </span>
  );
}
