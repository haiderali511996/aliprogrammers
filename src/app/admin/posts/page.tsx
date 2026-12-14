import Link from "next/link";
import Shell from "../Shell";
import { readPosts } from "@/lib/content";
import { formatDate } from "@/lib/text";

export default function PostsPage() {
  return (
    <Shell active="posts">
      <List />
    </Shell>
  );
}

async function List() {
  const posts = (await readPosts()).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <div className="adm__titlebar">
        <h1>Blog posts</h1>
        <Link href="/admin/posts/new" className="adm__btn">
          Write a new post
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className="adm__help">No posts yet.</p>
      ) : (
        <table className="adm__table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link href={`/admin/posts/${p.id}`}>{p.title}</Link>
                </td>
                <td>{formatDate(p.date)}</td>
                <td>{p.published ? <span className="adm__pill adm__pill--on">Published</span> : <span className="adm__pill">Draft</span>}</td>
                <td>
                  {p.published && (
                    <a href={`/blog/${p.slug}`} target="_blank" rel="noopener">
                      View ↗
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
