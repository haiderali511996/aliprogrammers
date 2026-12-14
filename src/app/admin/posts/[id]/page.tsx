import { notFound } from "next/navigation";
import PostForm from "../PostForm";
import Shell from "../../Shell";
import { readPosts, type Post } from "@/lib/content";

const empty = (): Post => ({
  id: "new",
  slug: "",
  title: "",
  excerpt: "",
  author: "",
  date: "",
  cover: "",
  body: "",
  seoTitle: "",
  seoDescription: "",
  published: false,
});

export default async function PostPage({ params }: PageProps<"/admin/posts/[id]">) {
  const { id } = await params;
  return (
    <Shell active={id === "new" ? "new" : "posts"}>
      <Edit id={id} />
    </Shell>
  );
}

async function Edit({ id }: { id: string }) {
  const post = id === "new" ? empty() : (await readPosts()).find((p) => p.id === id);
  if (!post) notFound();
  return (
    <>
      <h1>{id === "new" ? "New blog post" : "Edit blog post"}</h1>
      <PostForm post={post} />
    </>
  );
}
