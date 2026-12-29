import type { Metadata } from 'next';
import { Open_Sans, Poppins } from 'next/font/google';
import { draftMode } from 'next/headers';
import ConvertBox from '@/components/ConvertBox';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PreviewBar from '@/components/PreviewBar';
import ScrollReveal from '@/components/ScrollReveal';
import TagManager from '@/components/TagManager';
import { getSiteSettings } from '@/lib/cms';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
});

// Search engines stay out until launch. Set ALLOW_INDEXING=true on the
// production deployment only; staging and previews remain hidden.
const allowIndexing = process.env.ALLOW_INDEXING === 'true';

export const metadata: Metadata = {
  metadataBase: new URL('https://getonthevaluetrack.com'),
  // Search titles and descriptions follow deck slide 60.
  title: {
    default: 'Value Growth & Business Exit Planning | The Value Track',
    template: '%s | The Value Track',
  },
  description: 'Build business value and explore ownership transitions with The Value Track.',
  // What a link to the site looks like when shared on LinkedIn, in Slack or by text.
  // Each page supplies its own title and description; an article, its own picture.
  openGraph: {
    type: 'website',
    siteName: 'The Value Track',
    images: [{ url: '/images/share.jpg', width: 1200, height: 630, alt: 'The Value Track Advisory Partners' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Menus and contact details come from the admin (Site settings).
  const settings = await getSiteSettings();
  // An editor previewing unpublished changes from the admin.
  const { isEnabled: previewing } = await draftMode();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable}`}
      // In-page links scroll smoothly (globals.css); moving between pages stays instant.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-white font-sans text-body antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {previewing && <PreviewBar />}
        <Header
          settings={{
            phone: settings.phone,
            linkedin: settings.linkedin,
            linkedinLabel: settings.linkedinLabel,
            primaryNav: settings.primaryNav,
            resourcesLabel: settings.resourcesLabel,
            resourcesNav: settings.resourcesNav,
            headerCta: settings.headerCta,
          }}
        />
        <main id="main">{children}</main>
        <Footer settings={settings} />
        <ScrollReveal />
        {/* Promotional pop-ups and visit counting stay out of an editor's preview. */}
        {!previewing && <ConvertBox />}
        {!previewing && <TagManager />}
      </body>
    </html>
  );
}
