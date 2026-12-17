import type { Metadata } from 'next';
import SpeakingEngagements from '@/components/SpeakingEngagements';

// Design preview of the Speaking page's featured engagements and catalog,
// shown with the deck's unverified candidate entries. On the real page they
// stay hidden until each one is approved (lib/speaking.ts). Never indexed.
export const metadata: Metadata = {
  title: 'Preview: speaking engagements',
  robots: { index: false, follow: false },
};

export default function SpeakingPreview() {
  return <SpeakingEngagements preview />;
}
