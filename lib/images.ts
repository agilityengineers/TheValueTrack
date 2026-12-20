import type { StaticImageData } from 'next/image';
import type { Media } from '@/payload-types';
import type { BuiltInImage } from './builtIn';
import { images } from './site';

// A picture chosen in the admin: one of the photographs that ship with the site,
// or one uploaded to Images and files. An upload wins when both are set.

export type ImageChoice = {
  builtIn?: BuiltInImage | null;
  upload?: number | Media | null;
  alt?: string | null;
} | null;

export type ResolvedImage = {
  src: string | StaticImageData;
  alt: string;
  /** True for the site's own photographs, which carry a blurred placeholder. */
  blur: boolean;
};

export function resolveImage(choice: ImageChoice | undefined, size: 'card' | 'large' = 'large'): ResolvedImage | undefined {
  if (!choice) return undefined;
  const { upload } = choice;
  if (upload && typeof upload === 'object') {
    const url = upload.sizes?.[size]?.url || upload.url;
    if (url) return { src: url, alt: choice.alt?.trim() || upload.alt || '', blur: false };
  }
  const builtIn = choice.builtIn ? images[choice.builtIn] : undefined;
  return builtIn ? { src: builtIn, alt: choice.alt?.trim() ?? '', blur: true } : undefined;
}

/** `placeholder="blur"` only where the picture has a blurred copy to show. */
export const blurProps = (image: ResolvedImage) => (image.blur ? ({ placeholder: 'blur' } as const) : {});
