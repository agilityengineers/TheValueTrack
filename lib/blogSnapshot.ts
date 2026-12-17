// The blog as it was imported from the WordPress site (payload/seed-data/blog.json,
// written by `npm run import:wordpress`). The admin loads it into the database the
// first time it starts; without a database, the public blog reads it directly.

import fs from 'node:fs/promises';
import path from 'node:path';

export type SnapshotTopic = { name: string; slug: string; order: number };

export type SnapshotPost = {
  title: string;
  slug: string;
  publishedAt: string;
  excerpt: string;
  topics: string[];
  featured: boolean;
  image: { src: string; width: number; height: number; alt: string } | null;
  /** The post body in the editor's own format. */
  content: { root: { type: string; children: unknown[]; [key: string]: unknown }; [key: string]: unknown };
};

export type BlogSnapshot = { source: string; topics: SnapshotTopic[]; posts: SnapshotPost[] };

const FILE = path.join(process.cwd(), 'payload', 'seed-data', 'blog.json');

let snapshot: Promise<BlogSnapshot | null> | undefined;

/** Null when the file is missing — the blog is then simply empty until posts are written. */
export function loadBlogSnapshot(): Promise<BlogSnapshot | null> {
  snapshot ??= fs
    .readFile(FILE, 'utf8')
    .then((json) => JSON.parse(json) as BlogSnapshot)
    .catch(() => null);
  return snapshot;
}
