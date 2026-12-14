"use server";

import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  CONTENT_TAG,
  UPLOAD_DIR,
  defaultSite,
  readPosts,
  readSite,
  writePosts,
  writeSite,
  type Post,
  type SectionKey,
  type Site,
} from "@/lib/content";
import { endSession, loginLocked, passwordMatches, recordFail, requireAdmin, startSession } from "@/lib/auth";

export type Result = { ok: boolean; message: string; url?: string };

export async function login(_prev: Result, form: FormData): Promise<Result> {
  if (loginLocked()) return { ok: false, message: "Too many attempts. Try again in 10 minutes." };
  const password = String(form.get("password") ?? "");
  await new Promise((r) => setTimeout(r, 400));
  if (!passwordMatches(password)) {
    recordFail();
    return { ok: false, message: "Wrong password." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/** True when `value` has the same structure (types, keys) as `shape`. Arrays may change length. */
function sameShape(value: unknown, shape: unknown): boolean {
  if (Array.isArray(shape)) {
    if (!Array.isArray(value)) return false;
    return shape.length === 0 ? value.every((v) => typeof v === "string") : value.every((v) => sameShape(v, shape[0]));
  }
  if (shape !== null && typeof shape === "object") {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
    const keys = Object.keys(shape);
    const got = Object.keys(value);
    return got.length === keys.length && keys.every((k) => sameShape((value as Record<string, unknown>)[k], (shape as Record<string, unknown>)[k]));
  }
  return typeof value === typeof shape;
}

export async function saveSection(key: string, json: string): Promise<Result> {
  await requireAdmin();
  if (!Object.prototype.hasOwnProperty.call(defaultSite, key)) return { ok: false, message: "Unknown section." };
  if (json.length > 400_000) return { ok: false, message: "Content is too large." };
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return { ok: false, message: "Could not read the form data." };
  }
  if (!sameShape(value, defaultSite[key as SectionKey])) return { ok: false, message: "The content has an unexpected structure." };
  const site = await readSite();
  await writeSite({ ...site, [key]: value } as Site);
  updateTag(CONTENT_TAG);
  return { ok: true, message: "Saved. The website is updated." };
}

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export async function savePost(id: string, form: FormData): Promise<Result> {
  await requireAdmin();
  const get = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const title = get("title", 200);
  if (!title) return { ok: false, message: "A title is required." };
  const date = /^\d{4}-\d{2}-\d{2}$/.test(get("date", 10)) ? get("date", 10) : new Date().toISOString().slice(0, 10);
  const posts = await readPosts();
  const isNew = id === "new";
  const postId = isNew ? randomBytes(6).toString("hex") : id;
  if (!isNew && !posts.some((p) => p.id === postId)) return { ok: false, message: "This post no longer exists." };

  let slug = slugify(get("slug", 120) || title) || postId;
  if (posts.some((p) => p.slug === slug && p.id !== postId)) slug = `${slug}-${postId.slice(0, 4)}`;

  const post: Post = {
    id: postId,
    slug,
    title,
    excerpt: get("excerpt", 400),
    author: get("author", 100),
    date,
    cover: get("cover", 300),
    body: String(form.get("body") ?? "").slice(0, 200_000),
    seoTitle: get("seoTitle", 120),
    seoDescription: get("seoDescription", 320),
    published: form.get("published") === "on",
  };
  await writePosts(isNew ? [post, ...posts] : posts.map((p) => (p.id === postId ? post : p)));
  updateTag(CONTENT_TAG);
  if (isNew) redirect(`/admin/posts/${postId}?saved=1`);
  return { ok: true, message: post.published ? "Saved and published." : "Saved as a draft (not visible on the site)." };
}

export async function deletePost(id: string) {
  await requireAdmin();
  const posts = await readPosts();
  await writePosts(posts.filter((p) => p.id !== id));
  updateTag(CONTENT_TAG);
  redirect("/admin/posts");
}

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

export async function uploadImage(form: FormData): Promise<Result> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File)) return { ok: false, message: "No file received." };
  const ext = TYPES[file.type];
  if (!ext) return { ok: false, message: "Use a JPG, PNG, WebP, GIF or AVIF image." };
  if (file.size > 4 * 1024 * 1024) return { ok: false, message: "The image must be under 4 MB." };
  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
  const name = `${base}-${randomBytes(4).toString("hex")}.${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return { ok: true, message: "Uploaded.", url: `/uploads/${name}` };
}
