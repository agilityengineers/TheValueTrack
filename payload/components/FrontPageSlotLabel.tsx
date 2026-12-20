'use client';

import { useRowLabel } from '@payloadcms/ui';
import { useEffect, useState } from 'react';

type Slot = { post?: number | string | { id: number | string } | null; pinUntil?: string | null };
type PostInfo = { title: string; live: boolean; publishedAt?: string };

const today = () => dayInAtlanta(new Date().toISOString());

/** "2026-12-20" for a moment, in the site's own time zone. */
function dayInAtlanta(iso: string) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date(iso));
}

// "1 · Five questions before you sell", with a note when the row will not show
// on the blog right now, so the editor sees why before checking the page.
export function FrontPageSlotLabel() {
  const { data, rowNumber } = useRowLabel<Slot>();
  const id = data?.post && typeof data.post === 'object' ? data.post.id : data?.post;
  const [post, setPost] = useState<PostInfo | null>(null);

  useEffect(() => {
    if (id == null) return setPost(null);
    const controller = new AbortController();
    fetch(`/api/posts/${id}?depth=0&draft=true&select[title]=true&select[_status]=true&select[publishedAt]=true`, {
      credentials: 'include',
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((doc) => {
        if (!doc) return setPost(null);
        const live = doc._status === 'published' && (!doc.publishedAt || doc.publishedAt <= new Date().toISOString());
        setPost({ title: doc.title, live, publishedAt: doc.publishedAt });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [id]);

  const number = (rowNumber ?? 0) + 1;
  let note: string | null = null;
  if (post && !post.live) note = 'not published yet — the slot is filled for now';
  else if (data?.pinUntil && dayInAtlanta(data.pinUntil) < today()) note = 'feature date has passed — set aside';

  return (
    <span>
      <strong style={{ display: 'inline-block', minWidth: 22 }}>{number}</strong>
      {id == null ? 'Choose a post' : post?.title ?? 'Post'}
      {note && <em style={{ marginLeft: 8, color: 'var(--theme-warning-650, #9a4b00)', fontStyle: 'normal' }}>({note})</em>}
    </span>
  );
}
