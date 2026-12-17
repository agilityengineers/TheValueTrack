import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: { absolute: 'About The Value Track' },
  description: 'Meet the firm and its collaborative advisory approach.',
  alternates: { canonical: '/about-us/' },
};

// Holding page — headline and introduction from deck slide 31. The full page is a later phase.
export default function AboutPage() {
  return (
    <PlaceholderPage
      eyebrow="About"
      title="Strategic thinking. Practical execution."
      intro="Founded in 2000, The Value Track is a boutique value growth and exit advisory firm based in the Atlanta area. We help privately held business owners build value and navigate ownership transitions, combining strategic consulting with hands-on M&A experience."
    />
  );
}
