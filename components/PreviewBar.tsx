'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

// Shown across the top of the site while an editor is previewing unpublished
// changes from the admin. Inside the admin's own preview pane it stays out of
// the way and instead refreshes the page each time the admin saves, so the
// preview keeps up with the form beside it.
export default function PreviewBar() {
  const router = useRouter();
  const [framed, setFramed] = useState(true);

  useEffect(() => {
    const inFrame = window.self !== window.top || Boolean(window.opener);
    setFramed(window.self !== window.top);
    if (!inFrame) return;

    const admin = window.opener ?? window.parent;
    const onMessage = (event: MessageEvent) => {
      // Only the admin on this same site may ask for a refresh.
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === 'payload-document-event') router.refresh();
    };
    window.addEventListener('message', onMessage);
    // Tells the admin the page is ready to hear about saves.
    admin.postMessage({ type: 'payload-live-preview', ready: true }, window.location.origin);
    return () => window.removeEventListener('message', onMessage);
  }, [router]);

  if (framed) return null;

  return (
    <div className="on-dark sticky top-0 z-[80] flex flex-wrap items-center justify-center gap-x-5 gap-y-1 bg-brand px-6 py-2 text-center font-display text-[13.5px] font-semibold text-white print:hidden">
      <span>Preview — you are seeing changes that have not been published.</span>
      <form action="/api/preview/exit/" method="post">
        <button type="submit" className="cursor-pointer underline underline-offset-4 hover:text-brand-light">
          Leave preview
        </button>
      </form>
    </div>
  );
}
