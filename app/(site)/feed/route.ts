import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html';
import { getFeedPosts } from '@/lib/cms';
import { siteUrl } from '@/lib/site';

// The blog's RSS feed, at the same address the previous site used (/feed/), so
// existing subscribers and any email service reading the feed keep working.
export const revalidate = 300;

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = await getFeedPosts();

  const items = posts.map((post) => {
    const url = `${siteUrl}/${post.slug}/`;
    let html = '';
    try {
      html = convertLexicalToHTML({ data: post.content as never, disableContainer: true })
        // Links inside the site are stored without the domain; a feed needs them in full.
        .replace(/(href|src)="\/(?!\/)/g, `$1="${siteUrl}/`);
    } catch {
      html = `<p>${escape(post.excerpt)}</p>`;
    }
    return [
      '<item>',
      `<title>${escape(post.title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
      `<dc:creator>${escape(post.author)}</dc:creator>`,
      ...post.topics.map((topic) => `<category>${escape(topic.name)}</category>`),
      `<description>${escape(post.excerpt)}</description>`,
      `<content:encoded><![CDATA[${html.replace(/]]>/g, ']]]]><![CDATA[>')}]]></content:encoded>`,
      '</item>',
    ].join('');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '<channel>',
    '<title>The Value Track</title>',
    `<link>${siteUrl}/blog/</link>`,
    `<atom:link href="${siteUrl}/feed/" rel="self" type="application/rss+xml" />`,
    '<description>Practical ideas on business value and ownership transitions.</description>',
    '<language>en-US</language>',
    posts[0] ? `<lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>` : '',
    ...items,
    '</channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
