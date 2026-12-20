import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

// Leaves the preview: back to the site as visitors see it.
export async function POST(request: Request) {
  (await draftMode()).disable();
  const referer = request.headers.get('referer');
  let path = '/';
  try {
    if (referer) path = new URL(referer).pathname;
  } catch {
    // Keep the home page.
  }
  redirect(path);
}
