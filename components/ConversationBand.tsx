import { getSiteSettings } from '@/lib/cms';
import CtaBand from './CtaBand';

// The standard closing band: the firm's one primary call to action, the
// complimentary 30-minute conversation. Worded once in the admin (Site settings
// → Closing band) and shown the same on every page and blog post; a page can
// say something different by filling in its own headline or supporting line.
export default async function ConversationBand({
  id = 'conversation-heading',
  title,
  body,
}: {
  id?: string;
  title?: string | null;
  body?: string | null;
}) {
  const { closing } = await getSiteSettings();

  return (
    <CtaBand
      id={id}
      title={title?.trim() || closing.title}
      body={body?.trim() || closing.body}
      cta={{ label: closing.ctaLabel, href: closing.ctaHref }}
    />
  );
}
