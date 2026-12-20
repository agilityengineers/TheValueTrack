import { Open_Sans, Poppins } from 'next/font/google';
import type { ReactNode } from 'react';

// The site's two typefaces, loaded for the admin as well: Poppins for headings
// and labels, Open Sans for everything else. The admin's stylesheet
// (app/(payload)/custom.scss) reads them through --font-display and --font-body.
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });
const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], display: 'swap' });

const css = `:root{--tvt-font-display:${poppins.style.fontFamily},system-ui,sans-serif;--tvt-font-body:${openSans.style.fontFamily},system-ui,sans-serif}`;

export function BrandFonts({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </>
  );
}
