import Script from 'next/script';
import { convertBoxId } from '@/lib/site';

// ConvertBox's own embed snippet, unchanged apart from the ID being passed in.
const snippet = `!function(e,t){(e=t.createElement("script")).src="https://cdn.convertbox.com/convertbox/js/embed.js",e.id="app-convertbox-script",e.async=true,e.dataset.uuid=${JSON.stringify(convertBoxId)},document.getElementsByTagName("head")[0].appendChild(e)}(window,document);`;

// Loads ConvertBox, which shows the firm's promotional messages (pop-ups and
// banners) on the public pages. It is in the site layout, so it never loads in
// the admin, and it is left out of local development so test visits are not
// counted. What it does is disclosed in the Privacy Policy
// (app/(site)/privacy/page.tsx) — change the two together.
export default function ConvertBox() {
  if (!convertBoxId || process.env.NODE_ENV !== 'production') return null;

  return (
    <Script id="convertbox-loader" strategy="afterInteractive">
      {snippet}
    </Script>
  );
}
