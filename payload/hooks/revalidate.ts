import { revalidatePath } from 'next/cache';
import type { PayloadRequest } from 'payload';

// Refreshes the cached public pages after a change in the admin, so an edit
// shows on the site straight away rather than at the next timed refresh.
//
// Outside a web request (the first-run seed, command-line scripts) there is
// no page cache to refresh and Next.js throws; that case is ignored.
export function revalidatePaths(req: PayloadRequest | undefined, paths: string[]) {
  if (req?.context?.disableRevalidate) return;
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      // Not in a request context — nothing to refresh.
    }
  }
}

/** Refreshes every public page: for changes to what they all share (menus, contact details). */
export function revalidateSite(req: PayloadRequest | undefined) {
  if (req?.context?.disableRevalidate) return;
  try {
    revalidatePath('/', 'layout');
  } catch {
    // Not in a request context — nothing to refresh.
  }
}
