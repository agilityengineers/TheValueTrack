import type { Metadata } from 'next';
import { Open_Sans, Poppins } from 'next/font/google';
import ConvertBox from '@/components/ConvertBox';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollReveal from '@/components/ScrollReveal';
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
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable}`}
      // In-page links scroll smoothly (globals.css); moving between pages stays instant.
      data-scroll-behavior="smooth"
    >
      <body className="bg-white font-sans text-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollReveal />
        <ConvertBox />
      </body>
    </html>
  );
}
