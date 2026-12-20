import { textLink } from '@/lib/styles';
import SmartLink from './SmartLink';

// A green text link that ends in an arrow. The arrow is joined to the last
// word by a non-breaking space, so it never drops onto a line of its own.
export default function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <SmartLink href={href} className={textLink}>
      {children}
      {'\u00A0'}
      <span aria-hidden className="transition-[margin] duration-200 group-hover:ml-1">
        →
      </span>
    </SmartLink>
  );
}
