// Helpers for the rich text the admin's editor stores (Lexical).

type RichTextNode = { type: string; text?: string; children?: RichTextNode[] };

const BLOCKS = new Set(['paragraph', 'heading', 'listitem', 'quote']);

function nodeText(node: RichTextNode): string {
  if (node.type === 'text') return node.text ?? '';
  if (node.type === 'linebreak') return ' ';
  const inner = (node.children ?? []).map(nodeText).join('');
  return BLOCKS.has(node.type) ? `${inner}\n` : inner;
}

/** The words of a post with no formatting: used for search, summaries and reading time. */
export function richTextToPlain(state: unknown): string {
  const root = (state as { root?: RichTextNode } | null | undefined)?.root;
  if (!root) return '';
  return nodeText(root)
    .replace(/[ \t\u00a0]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .trim();
}

/** A summary cut at a word, for posts saved without an excerpt. */
export function summarise(text: string, length = 190): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= length + 30) return flat;
  const cut = flat.slice(0, length);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
}

/** Whole minutes at an unhurried reading pace; never less than one. */
export function readingMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}
