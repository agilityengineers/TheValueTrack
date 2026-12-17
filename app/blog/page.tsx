import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: 'Business Value & Exit Insights',
  description: 'Practical ideas on business value and ownership transitions.',
  alternates: { canonical: '/blog/' },
};

// Holding page — headline and introduction from deck slide 45. The full page is a later phase.
export default function BlogPage() {
  return (
    <PlaceholderPage
      eyebrow="Blog"
      title="Ideas for building value and creating options."
      intro="Practical perspectives from The Value Track."
    />
  );
}
