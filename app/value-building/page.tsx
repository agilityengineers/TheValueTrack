import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: 'Increase Business Value',
  description: 'Strengthen earnings, reduce risk and build transferable value.',
  alternates: { canonical: '/value-building/' },
};

// Holding page — headline and introduction from deck slide 14. The full page is a later phase.
export default function ValueGrowthPage() {
  return (
    <PlaceholderPage
      eyebrow="Value Growth"
      title="Increase the value of your business."
      intro="Build sustainable earnings, reduce risk and make your business less dependent on you. A more transferable business gives you more choices, whether or not you plan to sell."
    />
  );
}
