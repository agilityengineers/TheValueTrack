import type { Metadata } from 'next';
import Testimonials from '@/components/Testimonials';

// Design preview of the home page's client-quotes section, which stays hidden
// on the home page itself until a quote is marked "Show on website" in the admin.
// Never indexed, whatever the site-wide setting.
export const metadata: Metadata = {
  title: 'Preview: client quotes',
  robots: { index: false, follow: false },
};

export default function ClientQuotesPreview() {
  return <Testimonials preview />;
}
