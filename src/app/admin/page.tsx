import Link from "next/link";
import Shell from "./Shell";
import { sectionInfo } from "./sections";
import { readPosts } from "@/lib/content";

export default async function AdminHome() {
  return (
    <Shell active="">
      <Dashboard />
    </Shell>
  );
}

async function Dashboard() {
  const posts = await readPosts();
  return (
    <>
      <h1>Website content</h1>
      <p className="adm__help">Choose what to edit. Changes appear on the website as soon as you save.</p>
      <ul className="adm__cards">
        {Object.entries(sectionInfo).map(([key, s]) => (
          <li key={key}>
            <Link href={`/admin/section/${key}`}>
              <b>{s.label}</b>
              <span>{s.help}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/admin/posts">
            <b>Blog posts ({posts.length})</b>
            <span>Write, edit and publish articles, each with its own SEO title and description.</span>
          </Link>
        </li>
      </ul>
    </>
  );
}
