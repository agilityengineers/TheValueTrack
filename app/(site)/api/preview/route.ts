import config from '@payload-config';
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPayload } from 'payload';

// Opens a page of the site showing its unpublished changes. The admin's
// "Preview" button and its side-by-side preview both come through here:
// /api/preview/?path=/value-building/
//
// Only someone signed in to the admin gets in. Everyone else is sent to the
// published page, so the address is safe to share by mistake.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path') ?? '/';
  // A path on this site only — never another site's address.
  const destination = /^\/(?!\/)[\w\-./#?=&%]*$/.test(path) ? path : '/';

  let signedIn = false;
  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: request.headers });
    signedIn = Boolean(user);
  } catch {
    // No database: there are no drafts to preview.
  }

  const draft = await draftMode();
  if (signedIn) draft.enable();
  else draft.disable();

  redirect(destination);
}
