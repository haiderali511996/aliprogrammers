import type { Metadata } from "next";
import { Cta, PageHead, PostList } from "@/components/sections";
import { getPosts, getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.blog, alternates: { canonical: "/blog" } };
}

export default async function Blog() {
  const site = await getSite();
  const posts = await getPosts();
  return (
    <>
      <PageHead kicker="Blog" title="Recent blog *posts*" lead={site.seo.blog.description} />
      <section className="section section--flush wrap">
        <PostList posts={posts} />
      </section>
      <Cta contact={site.contact} />
    </>
  );
}
