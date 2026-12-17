/**
 * Brings the blog over from the WordPress site.
 *
 *   npm run import:wordpress                 (reads https://getonthevaluetrack.com)
 *   npm run import:wordpress -- --source https://old.example.com --cache ./.wp-cache
 *
 * What it does, for every published post:
 *   1. reads the post, its categories and its featured image from the WordPress REST API;
 *   2. cleans the formatting (inline colours and fonts, empty paragraphs, typed "•" bullets,
 *      skipped heading levels) without changing any of the words;
 *   3. converts the post into the format the admin's editor stores;
 *   4. checks that the converted post contains exactly the same text as the original;
 *   5. saves a web-sized copy of the featured image under public/wp-content/uploads/.
 *
 * The result is payload/seed-data/blog.json. The site reads that file two ways: it is loaded
 * into the database the first time the admin starts, and it is what the blog shows when no
 * database is connected. Running the import again later picks up posts written since —
 * posts already loaded into the database are left alone.
 */
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';
import { JSDOM } from 'jsdom';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

import config from '../payload.config';

// ---------------------------------------------------------------------------
// Settings

const args = process.argv.slice(2);
const arg = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const SOURCE = (arg('source') || 'https://getonthevaluetrack.com').replace(/\/+$/, '');
const CACHE = arg('cache') ? path.resolve(arg('cache')!) : undefined;
const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, 'payload/seed-data/blog.json');
const PUBLIC_DIR = path.join(ROOT, 'public');

/** The three posts David's deck names as featured, with the line it gives each card (slide 45). */
const FEATURED = new Map([
  ['your-company-is-losing-value', 'Why everyday decisions influence future value.'],
  ['the-election-came-and-went-your-business-needs-to-keep-moving', 'Keep moving despite uncertainty.'],
  ['business-valuation-reality-what-is-my-business-worth-and-why', 'Understand the factors behind what your business is worth.'],
]);

/** Addresses of the old site, in every spelling the posts use. */
const OWN_HOSTS = new Set(['getonthevaluetrack.com', 'www.getonthevaluetrack.com', new URL(SOURCE).hostname]);

const MAX_IMAGE_WIDTH = 1600;
const MAX_HEADING_LENGTH = 140;
const EXCERPT_LENGTH = 190;

// ---------------------------------------------------------------------------
// Reading WordPress

type WpPost = {
  id: number;
  date_gmt: string;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  categories: number[];
  _embedded?: {
    'wp:featuredmedia'?: { source_url?: string; alt_text?: string }[];
  };
};
type WpCategory = { id: number; name: string; slug: string; count: number };

async function cached<T>(name: string, load: () => Promise<T>): Promise<T> {
  if (CACHE) {
    try {
      return JSON.parse(await fs.readFile(path.join(CACHE, name), 'utf8')) as T;
    } catch {
      /* not cached yet */
    }
  }
  const value = await load();
  if (CACHE) {
    await fs.mkdir(CACHE, { recursive: true });
    await fs.writeFile(path.join(CACHE, name), JSON.stringify(value));
  }
  return value;
}

async function fetchAll<T>(endpoint: string): Promise<T[]> {
  const all: T[] = [];
  for (let page = 1; ; page += 1) {
    const url = `${SOURCE}/wp-json/wp/v2/${endpoint}${endpoint.includes('?') ? '&' : '?'}per_page=100&page=${page}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    all.push(...((await response.json()) as T[]));
    if (page >= Number(response.headers.get('x-wp-totalpages') || 1)) return all;
  }
}

async function fetchImage(url: string): Promise<Buffer> {
  const cacheFile = CACHE ? path.join(CACHE, 'img', path.basename(new URL(url).pathname)) : undefined;
  if (cacheFile) {
    try {
      return await fs.readFile(cacheFile);
    } catch {
      /* not cached yet */
    }
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (cacheFile) {
    await fs.mkdir(path.dirname(cacheFile), { recursive: true });
    await fs.writeFile(cacheFile, buffer);
  }
  return buffer;
}

// ---------------------------------------------------------------------------
// Small text helpers

const decode = (html: string) => new JSDOM(`<body>${html}</body>`).window.document.body.textContent || '';
const tidy = (text: string) => text.replace(/[\u00a0\s]+/g, ' ').trim();
/** Text with everything that is allowed to differ removed: spacing and typed bullets. */
const fingerprint = (text: string) => text.replace(/[\s\u00a0\u200b•]+/g, '');

// ---------------------------------------------------------------------------
// Cleaning a post's HTML

type Notes = { removed: string[]; lists: number; headingsToText: number };

const BLOCK_TAGS = new Set(['P', 'DIV', 'UL', 'OL', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'HR', 'FIGURE', 'TABLE']);

function unwrap(element: Element) {
  element.replaceWith(...Array.from(element.childNodes));
}

function rename(element: Element, tag: string): Element {
  const next = element.ownerDocument.createElement(tag);
  next.append(...Array.from(element.childNodes));
  const align = (element as HTMLElement).style?.textAlign;
  if (align === 'center' || align === 'right') (next as HTMLElement).style.textAlign = align;
  element.replaceWith(next);
  return next;
}

/** Removes line breaks and blank text at the very start and end of a block. */
function trimEdges(block: Element) {
  for (const edge of ['firstChild', 'lastChild'] as const) {
    for (;;) {
      let node: ChildNode | null = block[edge];
      // Walk down through wrappers such as <strong> to the outermost leaf.
      while (node && node.nodeType === 1 && (node as Element).tagName !== 'BR' && node[edge]) node = node[edge];
      if (!node) break;
      const isBreak = node.nodeType === 1 && (node as Element).tagName === 'BR';
      const isBlank = node.nodeType === 3 && !tidy(node.textContent || '');
      const isEmptyInline =
        node.nodeType === 1 && !(node as Element).childNodes.length && !['HR', 'IMG'].includes((node as Element).tagName);
      if (!isBreak && !isBlank && !isEmptyInline) break;
      node.remove();
    }
  }
}

function normaliseLink(anchor: HTMLAnchorElement) {
  let href = (anchor.getAttribute('href') || '').trim();
  // "mailto://name@…" opens nothing in most mail programs.
  href = href.replace(/^mailto:\/\//i, 'mailto:');
  try {
    const url = new URL(href);
    if ((url.protocol === 'http:' || url.protocol === 'https:') && OWN_HOSTS.has(url.hostname)) {
      // Links to the site itself become relative, so they work on any address the site runs on.
      href = `${url.pathname.endsWith('/') || url.pathname.includes('.') ? url.pathname : `${url.pathname}/`}${url.search}${url.hash}`;
    }
  } catch {
    /* relative or unusual link: keep as written */
  }
  for (const name of Array.from(anchor.attributes).map((a) => a.name)) anchor.removeAttribute(name);
  anchor.setAttribute('href', href);
  if (/^https?:/i.test(href)) {
    anchor.setAttribute('target', '_blank');
    anchor.setAttribute('rel', 'noopener noreferrer');
  }
}

/**
 * David often typed lists as lines starting with "•". This turns each run of
 * such lines into a real list, leaving the lines around it as paragraphs.
 */
function bulletsToLists(paragraph: Element, notes: Notes) {
  const doc = paragraph.ownerDocument;
  if (!(paragraph.textContent || '').includes('•')) return;

  // Lines are separated by <br>. A <br> nested in a wrapper is left alone.
  const lines: ChildNode[][] = [[]];
  for (const node of Array.from(paragraph.childNodes)) {
    if (node.nodeType === 1 && (node as Element).tagName === 'BR') lines.push([]);
    else lines[lines.length - 1].push(node);
  }
  const textOf = (line: ChildNode[]) => tidy(line.map((n) => n.textContent || '').join(''));
  const isBullet = (line: ChildNode[]) => textOf(line).startsWith('•');
  if (!lines.some(isBullet)) return;

  const align = (paragraph as HTMLElement).style?.textAlign;
  const out: Element[] = [];
  let list: Element | null = null;
  let text: Element | null = null;

  for (const line of lines) {
    if (!textOf(line)) continue;
    if (isBullet(line)) {
      text = null;
      if (!list) {
        list = doc.createElement('ul');
        out.push(list);
        notes.lists += 1;
      }
      const item = doc.createElement('li');
      item.append(...line);
      // Take the typed bullet off the front of the line.
      const walker = doc.createTreeWalker(item, 4 /* text nodes */);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!tidy(node.textContent || '')) continue;
        node.textContent = (node.textContent || '').replace(/^[\s\u00a0]*•[\s\u00a0]*/, '');
        break;
      }
      list.append(item);
    } else {
      list = null;
      if (!text) {
        text = doc.createElement('p');
        if (align === 'center' || align === 'right') (text as HTMLElement).style.textAlign = align;
        out.push(text);
      } else {
        text.append(doc.createElement('br'));
      }
      text.append(...line);
    }
  }
  paragraph.replaceWith(...out);
}

function cleanHtml(html: string, notes: Notes): string {
  const { document } = new JSDOM(`<body>${html}</body>`).window;
  const body = document.body;
  const all = (selector: string) => Array.from(body.querySelectorAll(selector));

  // WordPress link previews, scripts and inline images. (Inline images would need to be
  // uploaded to the media library; each one removed is listed in the import report.)
  for (const element of all('figure.wp-block-embed, iframe, script, style, noscript')) {
    if (element.isConnected) {
      notes.removed.push(`${element.tagName.toLowerCase()}: ${tidy(element.textContent || '') || element.getAttribute('src') || ''}`);
      element.remove();
    }
  }
  for (const image of all('img')) {
    notes.removed.push(`inline image: ${image.getAttribute('src')}`);
    image.remove();
  }
  for (const figure of all('figure')) unwrap(figure);

  // Inline styling. Underlines are kept as underlines; colours and fonts are dropped so
  // every post takes the site's own typography.
  for (const span of all('span, font')) {
    if (/text-decoration:\s*underline/i.test(span.getAttribute('style') || '')) rename(span, 'u');
    else unwrap(span);
  }
  for (const bold of all('b')) rename(bold, 'strong');
  for (const italic of all('i')) rename(italic, 'em');
  for (const anchor of all('a')) {
    if (anchor.getAttribute('href')) normaliseLink(anchor as HTMLAnchorElement);
    else unwrap(anchor);
  }

  // Loose wrappers become paragraphs.
  for (const div of all('div').reverse()) {
    const hasBlocks = Array.from(div.children).some((child) => BLOCK_TAGS.has(child.tagName));
    if (hasBlocks) unwrap(div);
    else rename(div, 'p');
  }

  // Every remaining attribute except links and centred/right-aligned text.
  for (const element of all('*')) {
    const align = (element as HTMLElement).style?.textAlign;
    for (const name of Array.from(element.attributes).map((a) => a.name)) {
      if (element.tagName === 'A' && ['href', 'target', 'rel'].includes(name)) continue;
      element.removeAttribute(name);
    }
    if (BLOCK_TAGS.has(element.tagName) && (align === 'center' || align === 'right')) {
      (element as HTMLElement).style.textAlign = align;
    }
  }

  // Non-breaking spaces were used as ordinary spaces and as blank lines.
  const walker = document.createTreeWalker(body, 4 /* text nodes */);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    node.textContent = (node.textContent || '').replace(/\u00a0/g, ' ');
  }

  for (const paragraph of all('p')) bulletsToLists(paragraph, notes);
  // Bulleted lines typed as separate paragraphs end up as neighbouring lists: join them.
  for (const list of all('ul')) {
    let next = list.nextSibling;
    while (next && next.nodeType === 3 && !tidy(next.textContent || '')) next = next.nextSibling;
    while (next && next.nodeType === 1 && (next as Element).tagName === 'UL' && !list.closest('li')) {
      const following = next as Element;
      list.append(...Array.from(following.childNodes));
      next = following.nextSibling;
      following.remove();
      while (next && next.nodeType === 3 && !tidy(next.textContent || '')) next = next.nextSibling;
    }
  }

  // Headings: the post title is the page's only top-level heading, so the largest heading a
  // post uses becomes a second-level heading, the next a third-level one, and so on.
  for (const heading of all('h1, h2, h3, h4, h5, h6')) {
    for (const strong of Array.from(heading.querySelectorAll('strong'))) unwrap(strong);
    if (tidy(heading.textContent || '').length > MAX_HEADING_LENGTH) {
      // A whole paragraph set as a heading for emphasis: keep the emphasis, not the heading.
      const paragraph = rename(heading, 'p');
      const strong = document.createElement('strong');
      strong.append(...Array.from(paragraph.childNodes));
      paragraph.append(strong);
      notes.headingsToText += 1;
    }
  }
  const levels = [...new Set(all('h1, h2, h3, h4, h5, h6').map((h) => Number(h.tagName[1])))].sort();
  for (const heading of all('h1, h2, h3, h4, h5, h6')) {
    const level = Math.min(2 + levels.indexOf(Number(heading.tagName[1])), 4);
    if (heading.tagName !== `H${level}`) rename(heading, `h${level}`);
  }

  // Blank lines and stray line breaks.
  for (const block of all('p, li, h2, h3, h4, blockquote')) {
    trimEdges(block);
    const empty = !tidy(block.textContent || '') && !block.querySelector('hr');
    if (empty && block.tagName !== 'BLOCKQUOTE') block.remove();
  }
  for (const element of all('strong, em, u, a, ul, ol, blockquote')) {
    if (element.isConnected && !tidy(element.textContent || '') && !element.querySelector('br, hr')) element.remove();
  }

  return body.innerHTML;
}

// ---------------------------------------------------------------------------
// Tidying the converted post

type LexicalNode = {
  type: string;
  text?: string;
  children?: LexicalNode[];
  fields?: { url?: string; newTab?: boolean; linkType?: string };
  [key: string]: unknown;
};

function tidyNodes(nodes: LexicalNode[]): LexicalNode[] {
  const out: LexicalNode[] = [];
  for (const node of nodes) {
    if (node.children) node.children = tidyNodes(node.children);
    if (node.type === 'link' && node.fields) {
      node.fields.linkType = 'custom';
      node.fields.newTab = /^https?:/i.test(node.fields.url || '');
    }
    const blank = !textOf(node).trim();
    if (['paragraph', 'heading', 'listitem', 'list', 'quote'].includes(node.type) && blank) continue;
    out.push(node);
  }
  return out;
}

function textOf(node: LexicalNode): string {
  if (node.type === 'text') return node.text || '';
  if (node.type === 'linebreak') return '\n';
  const inner = (node.children || []).map(textOf).join('');
  return ['paragraph', 'heading', 'listitem', 'quote'].includes(node.type) ? `${inner}\n` : inner;
}

/** A card-sized summary: the opening sentences of the post, cut at a word. */
function makeExcerpt(root: LexicalNode): string {
  let text = '';
  for (const block of root.children || []) {
    if (block.type !== 'paragraph') continue;
    const line = tidy(textOf(block));
    const allBold = (block.children || []).every((child) => child.type !== 'text' || (Number(child.format) & 1) === 1);
    // Short bold lines are sub-headings, not sentences.
    if (!line || (allBold && line.length < 90 && !/[.?!]$/.test(line))) continue;
    text = text ? `${text} ${line}` : line;
    if (text.length >= EXCERPT_LENGTH) break;
  }
  if (text.length <= EXCERPT_LENGTH + 30) return text;
  const cut = text.slice(0, EXCERPT_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
}

// ---------------------------------------------------------------------------
// Images

type SavedImage = { src: string; width: number; height: number; bytes: number; originalBytes: number };
const savedImages = new Map<string, SavedImage>();

async function saveImage(sourceUrl: string): Promise<SavedImage> {
  const known = savedImages.get(sourceUrl);
  if (known) return known;

  const original = await fetchImage(sourceUrl);
  const meta = await sharp(original).metadata();
  const stats = await sharp(original).stats();
  // "Opaque" includes pictures saved with a transparency channel that is not actually used.
  const opaque = !meta.hasAlpha || stats.isOpaque || (stats.channels[3]?.mean ?? 0) > 254;
  const tooWide = (meta.width || 0) > MAX_IMAGE_WIDTH;

  let pathname = decodeURIComponent(new URL(sourceUrl).pathname);
  let output = original;
  const pipeline = () => {
    const image = sharp(original).rotate();
    return tooWide ? image.resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true }) : image;
  };

  if (meta.format === 'png' && opaque && original.length > 300_000) {
    // A photograph saved as a PNG: the same picture as a JPEG is a tenth of the size.
    output = await pipeline().flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
    pathname = pathname.replace(/(\.png)+$/i, '.jpg');
  } else if (meta.format === 'png') {
    if (tooWide) output = await pipeline().png({ compressionLevel: 9 }).toBuffer();
  } else if (tooWide || original.length > 350_000) {
    const smaller = await pipeline().jpeg({ quality: 80, mozjpeg: true }).toBuffer();
    if (smaller.length < original.length) output = smaller;
  }

  const file = path.join(PUBLIC_DIR, pathname);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, output);

  const final = await sharp(output).metadata();
  const saved: SavedImage = {
    src: pathname,
    width: final.width || 0,
    height: final.height || 0,
    bytes: output.length,
    originalBytes: original.length,
  };
  savedImages.set(sourceUrl, saved);
  return saved;
}

// ---------------------------------------------------------------------------
// The import

async function main() {
  console.log(`Reading the blog from ${SOURCE}${CACHE ? ` (cache: ${CACHE})` : ''}\n`);

  const [wpPosts, wpCategories] = await Promise.all([
    cached('posts.json', () => fetchAll<WpPost>('posts?_embed=wp:featuredmedia&status=publish')),
    cached('categories.json', () => fetchAll<WpCategory>('categories')),
  ]);

  // Categories keep their addresses. Their names lose the "1. " … "8. " ordering
  // prefixes, which become the order instead.
  const used = new Set(wpPosts.flatMap((post) => post.categories));
  const topics = wpCategories
    .filter((category) => used.has(category.id))
    .map((category) => {
      const name = decode(category.name);
      const prefix = name.match(/^(\d+)\.\s*/);
      return { id: category.id, name: name.replace(/^\d+\.\s*/, ''), slug: category.slug, order: prefix ? Number(prefix[1]) : 0 };
    })
    .sort((a, b) => (a.order || 99) - (b.order || 99) || a.name.localeCompare(b.name))
    .map((topic, index) => ({ ...topic, order: index + 1 }));
  const topicSlug = new Map(topics.map((topic) => [topic.id, topic.slug]));

  const editorConfig = await editorConfigFactory.default({ config: await config });
  const knownPaths = new Set(wpPosts.map((post) => `/${post.slug}/`));
  const posts = [];
  const problems: string[] = [];
  const report = { lists: 0, headingsToText: 0, removed: [] as string[], internalLinks: new Map<string, number>() };

  for (const wp of [...wpPosts].sort((a, b) => b.date_gmt.localeCompare(a.date_gmt))) {
    const notes: Notes = { removed: [], lists: 0, headingsToText: 0 };
    const cleaned = cleanHtml(wp.content.rendered, notes);
    const state = convertHTMLToLexical({ editorConfig, html: cleaned, JSDOM }) as unknown as { root: LexicalNode };
    state.root.children = tidyNodes(state.root.children || []);

    // The check that matters: same words, in the same order, before and after.
    const original = new JSDOM(`<body>${wp.content.rendered}</body>`).window.document.body;
    original.querySelectorAll('figure.wp-block-embed, iframe, script, style, noscript').forEach((e) => e.remove());
    const before = fingerprint(original.textContent || '');
    const after = fingerprint(textOf(state.root));
    if (before !== after) {
      let i = 0;
      while (i < before.length && before[i] === after[i]) i += 1;
      problems.push(`${wp.slug}: text differs at character ${i}: “${before.slice(i - 30, i + 40)}” → “${after.slice(i - 30, i + 40)}”`);
    }

    // Count where the posts link inside the site, for the report.
    const collect = (node: LexicalNode) => {
      const url = node.type === 'link' ? node.fields?.url : undefined;
      if (url?.startsWith('/')) {
        const key = knownPaths.has(url) ? '(another post)' : url;
        report.internalLinks.set(key, (report.internalLinks.get(key) || 0) + 1);
      }
      (node.children || []).forEach(collect);
    };
    collect(state.root);

    const media = wp._embedded?.['wp:featuredmedia']?.[0];
    const image = media?.source_url ? await saveImage(media.source_url) : undefined;
    const manualExcerpt = !/\[(&hellip;|…)\]/.test(wp.excerpt.rendered) ? tidy(decode(wp.excerpt.rendered)) : '';

    posts.push({
      title: tidy(decode(wp.title.rendered)),
      slug: wp.slug,
      publishedAt: `${wp.date_gmt}.000Z`,
      excerpt: FEATURED.get(wp.slug) || manualExcerpt || makeExcerpt(state.root),
      topics: wp.categories.map((id) => topicSlug.get(id)).filter(Boolean),
      featured: FEATURED.has(wp.slug),
      image: image ? { src: image.src, width: image.width, height: image.height, alt: tidy(media?.alt_text || '') } : null,
      content: state,
    });

    report.lists += notes.lists;
    report.headingsToText += notes.headingsToText;
    report.removed.push(...notes.removed.map((note) => `${wp.slug}: ${note}`));
  }

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  // One post per line, so a later import shows up as a readable change.
  const json = [
    '{',
    `"source": ${JSON.stringify(SOURCE)},`,
    `"topics": ${JSON.stringify(topics.map(({ name, slug, order }) => ({ name, slug, order })))},`,
    '"posts": [',
    posts.map((post) => JSON.stringify(post)).join(',\n'),
    ']',
    '}',
    '',
  ].join('\n');
  await fs.writeFile(OUT_FILE, json);

  const images = [...savedImages.values()];
  const mb = (bytes: number) => `${(bytes / 1_048_576).toFixed(1)} MB`;
  console.log(`Posts        ${posts.length} (${posts.filter((p) => p.featured).length} featured)`);
  console.log(`Topics       ${topics.map((t) => t.name).join(' · ')}`);
  console.log(`Images       ${images.length} files, ${mb(images.reduce((n, i) => n + i.originalBytes, 0))} → ${mb(images.reduce((n, i) => n + i.bytes, 0))}`);
  console.log(`Lists made   ${report.lists} (from lines typed with “•”)`);
  console.log(`Headings     ${report.headingsToText} over-long headings turned into bold paragraphs`);
  console.log(`Removed      ${report.removed.length ? '' : 'nothing'}`);
  for (const line of report.removed) console.log(`  - ${line}`);
  console.log('Links inside the site:');
  for (const [url, count] of [...report.internalLinks].sort((a, b) => b[1] - a[1])) console.log(`  ${String(count).padStart(3)}  ${url}`);
  console.log(`\nWrote ${path.relative(ROOT, OUT_FILE)} (${mb(Buffer.byteLength(json))})`);

  if (problems.length) {
    console.error(`\n${problems.length} post(s) did not convert word for word:`);
    for (const problem of problems) console.error(`  ✗ ${problem}`);
    process.exit(1);
  }
  console.log(`Text check   all ${posts.length} posts match the originals word for word`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
