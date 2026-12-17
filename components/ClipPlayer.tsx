'use client';

import { useRef } from 'react';
import type { SiteClip } from '@/lib/cms';
import { CloseIcon, PlayIcon } from './icons';

// A play button laid over a card's picture. Pressing it opens the clip in a
// window above the page, sized to the clip's own shape — so an upright clip
// plays upright however wide the card is.
//
// The player's frame has the shape of the picture, and the video fills it. For
// a clip delivered with black bars around the picture (see `bundledClips` in
// lib/speaking.ts) that leaves the bars outside the frame; the file itself is
// untouched. Nothing is downloaded until the visitor presses play.
export default function ClipPlayer({ clip, title }: { clip: SiteClip; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {
      // Playback was blocked or interrupted: the visitor can press play in the player.
    });
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Play the clip: ${title}`}
        className="group/play absolute inset-0 flex cursor-pointer items-center justify-center bg-navy-dark/15 transition-colors duration-[250ms] hover:bg-navy-dark/30"
      >
        <span className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-brand pl-1 text-white shadow-badge transition-[transform,background-color] duration-[250ms] group-hover/play:scale-105 group-hover/play:bg-brand-dark">
          <PlayIcon size={26} />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        // Closing by any route — the button, the Escape key, a click outside — stops the clip.
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="on-dark m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-navy-dark/85"
      >
        <div
          className="relative overflow-hidden rounded bg-black"
          style={{
            aspectRatio: clip.aspect,
            // As tall as the window comfortably allows, and never wider than it.
            width: `min(92vw, calc(min(86dvh, 780px) * ${clip.aspect}))`,
          }}
        >
          <video
            ref={videoRef}
            src={clip.src}
            poster={clip.poster}
            preload="none"
            playsInline
            controls
            // Full screen would show the whole frame again, black bars included.
            controlsList="nodownload nofullscreen noplaybackrate"
            disablePictureInPicture
            aria-label={title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close the clip"
            className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-navy-dark/70 text-white transition-colors hover:bg-navy-dark"
          >
            <CloseIcon size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
