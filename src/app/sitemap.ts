import type { MetadataRoute } from "next";
import { getPosts, getSite } from "@/lib/content";
import { nav } from "@/lib/nav";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ settings }, posts] = await Promise.all([getSite(), getPosts()]);
  const base = settings.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, priority: 1 },
    ...nav.map((n) => ({ url: `${base}${n.href}`, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
