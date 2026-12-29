import Link from 'next/link';
import { isExternal } from '@/lib/siteDefaults';

// A link whose address was typed in the admin. A page on this site is a normal
// link; a full web address opens in a new tab and says so to screen readers. So
// does a file on this site, such as a PDF, which is not a page to navigate to.
const isFile = (href: string) => /^\/[^?#]+\.(pdf|docx?|pptx?|xlsx?|zip)$/i.test(href);

export default function SmartLink({
  href,
  className,
  children,
  ...rest
}: { href: string; className?: string; children: React.ReactNode } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'href'
>) {
  if (isExternal(href) || isFile(href) || /^(mailto:|tel:)/.test(href)) {
    const newTab = isExternal(href) || isFile(href);
    return (
      <a href={href} className={className} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>
        {children}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
