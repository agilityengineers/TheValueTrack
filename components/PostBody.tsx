import {
  LinkJSXConverter,
  RichText,
  type JSXConvertersFunction,
} from '@payloadcms/richtext-lexical/react';
import type { SitePost } from '@/lib/cms';

// A link made in the editor by choosing another post (rather than typing an
// address) arrives as a reference to that post; this turns it into its address.
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    internalDocToHref: ({ linkNode }) => {
      const doc = linkNode.fields.doc?.value;
      return doc && typeof doc === 'object' && 'slug' in doc ? `/${String(doc.slug)}/` : '/blog/';
    },
  }),
});

// The text of a post. Typography lives in globals.css under `.post-body`, so
// every post — imported or new — reads the same way.
export default function PostBody({ content }: { content: SitePost['content'] }) {
  return <RichText data={content as never} converters={converters} className="post-body" />;
}
