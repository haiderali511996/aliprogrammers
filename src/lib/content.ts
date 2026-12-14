import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { cacheTag } from "next/cache";
import seed from "../../content/site.json";

/** The shape of all editable site content. The seed file doubles as the schema. */
export type Site = typeof seed;
export type SectionKey = keyof Site;

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  cover: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
};

export const CONTENT_TAG = "content";
export const CONTENT_DIR = process.env.CONTENT_DIR || path.join(process.cwd(), "content");
export const UPLOAD_DIR = path.join(CONTENT_DIR, "uploads");
const SITE_FILE = path.join(CONTENT_DIR, "site.json");
const POSTS_FILE = path.join(CONTENT_DIR, "posts.json");

export const defaultSite: Site = seed;

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, data: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
  await fs.rename(tmp, file);
}

/** Uncached reads, for the admin panel and for writes. */
export async function readSite(): Promise<Site> {
  const stored = await readJson<Partial<Site>>(SITE_FILE, {});
  return { ...seed, ...stored };
}

export async function readPosts(): Promise<Post[]> {
  return readJson<Post[]>(POSTS_FILE, []);
}

export const writeSite = (site: Site) => writeJson(SITE_FILE, site);
export const writePosts = (posts: Post[]) => writeJson(POSTS_FILE, posts);

/** Cached reads for the public site. Saving in the admin panel expires the tag. */
export async function getSite(): Promise<Site> {
  "use cache";
  cacheTag(CONTENT_TAG);
  return readSite();
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  const posts = await readPosts();
  return posts.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}
