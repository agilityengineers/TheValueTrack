'use client';

import { useRef, useState } from 'react';
import { PlayIcon } from '../icons';

type VideoClipProps = {
  src: string;
  poster: string;
  /** Accessible name, e.g. "David Shavzin at the National Salon Suites Conference". */
  title: string;
};

// Plays a vertical clip that was delivered inside a 16:9 frame with black side
// bars. The file is served untouched: the frame is sized to the picture area
// (606×1080 of the 1920×1080 file) and `object-cover` crops the bars away.
// Nothing downloads until the visitor presses play.
export default function VideoClip({ src, poster, title }: VideoClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    videoRef.current?.play().catch(() => {
      // Playback was interrupted or blocked — the native controls remain.
    });
  };

  return (
    <div className="group relative aspect-[606/1080] overflow-hidden rounded bg-[#141b1e]">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        controlsList="nodownload nofullscreen noplaybackrate"
        disablePictureInPicture
        aria-label={title}
        onPlay={() => setStarted(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play video: ${title}`}
          className="absolute inset-0 flex cursor-pointer items-center justify-center border-0 bg-transparent"
        >
          <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-mint pl-1 text-white shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-[transform,background-color] duration-[250ms] group-hover:scale-105 group-hover:bg-mint-dark">
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
}
