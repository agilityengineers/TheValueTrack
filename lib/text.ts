// A headline of short sentences — "Build value. Create options. Exit on your
// terms." — reads best when each sentence stays whole on its line. This splits
// a headline into its sentences; the page keeps each from breaking where it is
// short enough to fit.

export function sentences(headline: string): string[] {
  return headline
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Short enough to hold on one line from a small tablet up. */
export const keepsWhole = (sentence: string) => sentence.length <= 30;
