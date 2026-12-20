import {
  LinkJSXConverter,
  RichText,
  type JSXConvertersFunction,
} from '@payloadcms/richtext-lexical/react';
import { pagePath } from '@/lib/builtIn';
import type { SitePost } from '@/lib/cms';

// A link made in the editor by choosing a post or page (rather than typing an
// address) arrives as a reference to it; this turns it into its address.
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    internalDocToHref: ({ linkNode }) => {
      const doc = linkNode.fields.doc?.value;
      if (!doc || typeof doc !== 'object' || !('slug' in doc)) return '/blog/';
      // A page's address and a post's are both at the top level; only the home page differs.
      return linkNode.fields.doc?.relationTo === 'pages' ? pagePath(String(doc.slug)) : `/${String(doc.slug)}/`;
    },
  }),
});

// The text of a post. Typography lives in globals.css under `.post-body`, so
// every post — imported or new — reads the same way.
export default function PostBody({ content }: { content: SitePost['content'] }) {
  return <RichText data={content as never} converters={converters} className="post-body" />;
}
