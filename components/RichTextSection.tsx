import type { SitePost } from '@/lib/cms';
import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';
import PostBody from './PostBody';

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

// A column of free text written in the admin's editor — headings, lists, links,
// quotes and pictures — set like a blog post. For pages that need to say more
// than the other sections hold. Edited in the admin as a "Free text" section.
export default function RichTextSection({
  id,
  anchor,
  eyebrow,
  title,
  content,
  background = 'white',
}: {
  id: string;
  anchor?: string;
  eyebrow?: string | null;
  title?: string | null;
  content: SitePost['content'];
  background?: keyof typeof BACKGROUNDS;
}) {
  return (
    <section id={anchor} aria-labelledby={title ? id : undefined} className={`${BACKGROUNDS[background]} py-24`}>
      <div data-reveal className="mx-auto max-w-[820px] px-6">
        {eyebrow && <p className={`mb-[18px] ${eyebrowClass}`}>{eyebrow}</p>}
        {title && (
          <h2 id={id} className={`mb-8 text-balance ${h2}`}>
            {title}
          </h2>
        )}
        <PostBody content={content} />
      </div>
    </section>
  );
}
