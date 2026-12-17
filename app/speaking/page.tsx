import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: { absolute: 'David Shavzin | Speaking & Media' },
  description: 'Explore presentations, podcasts and workshops.',
  alternates: { canonical: '/speaking/' },
};

// Holding page — headline and introduction from deck slide 36. The full page is a later phase.
export default function SpeakingPage() {
  return (
    <PlaceholderPage
      eyebrow="Speaking & Media"
      title="Practical insights for owners and their advisors."
      intro="David Shavzin speaks on business exit planning, value growth, business valuation and M&A. Drawing on real advisory and transaction experience, he delivers practical insights for owners, executives and their advisors."
    />
  );
}
