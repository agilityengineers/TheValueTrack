import Image from 'next/image';
import { blurProps, type ResolvedImage } from '@/lib/images';
import { eyebrow as eyebrowClass, h2, textLink } from '@/lib/styles';
import ArrowLink from './ArrowLink';
import { ExternalLinkIcon, LinkedInIcon } from './icons';

// A person: a round headshot beside their name and biography, like an author
// card. On phones the photo sits beside the name and the biography runs full
// width beneath. Edited in the admin as a "Person profile" section.
export default function FounderProfile({
  id,
  eyebrow,
  name,
  bio,
  image,
  cta,
  linkedin,
}: {
  id: string;
  eyebrow?: string | null;
  name: string;
  bio: string;
  image?: ResolvedImage;
  cta?: { label: string; href: string };
  linkedin?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby={id} className="bg-white py-24">
      <div
        data-reveal
        className={`mx-auto grid max-w-[900px] gap-x-6 gap-y-6 px-6 sm:gap-x-10 ${image ? 'grid-cols-[auto_1fr]' : ''}`}
      >
        {image && (
          <div className="relative size-[120px] shrink-0 overflow-hidden rounded-full shadow-card ring-2 ring-brand-light ring-offset-[6px] sm:row-span-2 sm:size-[200px]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              {...blurProps(image)}
              sizes="(min-width: 640px) 200px, 120px"
              className="object-cover object-top"
            />
          </div>
        )}

        <div className="self-center sm:self-end">
          {eyebrow && <p className={`mb-[18px] ${eyebrowClass}`}>{eyebrow}</p>}
          <h2 id={id} className={`text-balance ${h2}`}>
            {name}
          </h2>
        </div>

        <div className={image ? 'col-span-2 sm:col-span-1 sm:col-start-2' : ''}>
          <p className="whitespace-pre-line text-[17px] leading-[1.8]">{bio}</p>
          {(cta || linkedin) && (
            <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-4">
              {cta && <ArrowLink href={cta.href}>{cta.label}</ArrowLink>}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener"
                  className={`${textLink} !inline-flex items-center gap-2`}
                >
                  <LinkedInIcon size={16} />
                  {linkedin.label}
                  <ExternalLinkIcon size={12} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
