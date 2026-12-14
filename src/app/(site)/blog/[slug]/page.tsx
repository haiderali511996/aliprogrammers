/* eslint-disable @next/next/no-img-element -- images come from the content store */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Cta } from "@/components/sections";
import { getPost, getPosts, getSite } from "@/lib/content";
import { JsonLd, Markdown, formatDate } from "@/lib/text";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  const description = post.seoDescription || post.excerpt;
  return {
    title: post.seoTitle || post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seoTitle || post.title,
      description,
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

async function Article({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const [post, site] = await Promise.all([getPost(slug), getSite()]);
  if (!post) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.seoDescription || post.excerpt,
          datePublished: post.date,
          author: post.author ? { "@type": "Person", name: post.author } : undefined,
          publisher: { "@type": "Organization", name: site.settings.name },
          image: post.cover || undefined,
        }}
      />
      <article className="article wrap">
        <p className="label pagehead__kicker">
          <Link href="/blog">Blog</Link> · {formatDate(post.date)}
          {post.author && ` · ${post.author}`}
        </p>
        <h1>{post.title}</h1>
        {post.excerpt && <p className="article__lead">{post.excerpt}</p>}
        {post.cover && <img className="article__cover" src={post.cover} alt="" />}
        <div className="prose">
          <Markdown source={post.body} />
        </div>
        <Link href="/blog" className="link">
          ← All posts
        </Link>
      </article>
      <Cta contact={site.contact} />
    </>
  );
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<div className="article wrap" aria-busy="true" />}>
      <Article params={params} />
    </Suspense>
  );
}
