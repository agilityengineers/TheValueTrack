import Script from 'next/script';
import { tagManagerId } from '@/lib/site';

// Google's own Tag Manager snippet, unchanged apart from the ID being passed in.
const snippet = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(tagManagerId)});`;

// Loads Google Tag Manager, which in turn loads Google Analytics. Only the live
// site has it: ALLOW_INDEXING=true is what marks a deployment as live (see the
// layout), so visits to staging and local copies are never counted. What it does
// is disclosed in the Privacy Policy (app/(site)/privacy/page.tsx) — change the
// two together.
export default function TagManager() {
  if (!tagManagerId || process.env.NODE_ENV !== 'production' || process.env.ALLOW_INDEXING !== 'true') return null;

  return (
    <Script id="google-tag-manager" strategy="afterInteractive">
      {snippet}
    </Script>
  );
}
