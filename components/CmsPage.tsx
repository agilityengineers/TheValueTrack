import type { Metadata } from 'next';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import RenderBlocks, { faqStructuredData } from '@/components/blocks/RenderBlocks';
import { pagePath } from '@/lib/builtIn';
import { getPage, getSiteSettings } from '@/lib/cms';

// A page built in the admin (Pages): its sections, in order. Every page of the
// site except the blog, the self-assessment and the two legal pages is drawn by
// this one component, so they all behave the same way: visitors get the
// published page, an editor previewing from the admin gets the latest changes,
// and a page that ships with the site falls back to its built-in content if the
// database cannot be reached.

async function load(slug: string) {
  const { isEnabled } = await draftMode();
  return getPage(slug, isEnabled);
}

export async function cmsPageMetadata(slug: string): Promise<Metadata> {
  const page = await load(slug);
  if (!page) return {};
  const title = page.seo.title ?? page.title;
  return {
    // The home page's title is the site's default unless it is given its own.
    ...(slug === 'home' && !page.seo.title ? {} : { title: page.seo.fullTitle ? { absolute: title } : title }),
    ...(page.seo.description ? { description: page.seo.description } : {}),
    alternates: { canonical: pagePath(page.slug) },
    ...(page.seo.hidden ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function CmsPage({ slug }: { slug: string }) {
  const [page, settings] = await Promise.all([load(slug), getSiteSettings()]);
  if (!page) notFound();

  const faq = faqStructuredData(page.layout);

  return (
    <>
      {faq && (
        <script
          type="application/ld+json"
          // Serialized from the page's own questions; "<" is escaped so it cannot close the tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, '\\u003c') }}
        />
      )}
      <RenderBlocks sections={page.layout} settings={settings} />
    </>
  );
}
