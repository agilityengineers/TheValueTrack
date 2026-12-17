'use client';

import { useRowLabel } from '@payloadcms/ui';

// One line per self-assessment answer on a lead: "No — Key processes are documented."
export function AnswerRowLabel() {
  const { data } = useRowLabel<{ statement?: string | null; answer?: string | null }>();
  const answer = data?.answer === 'no' ? 'No' : 'Yes';

  return (
    <span>
      <strong style={{ display: 'inline-block', minWidth: 34 }}>{answer}</strong>
      {data?.statement}
    </span>
  );
}
