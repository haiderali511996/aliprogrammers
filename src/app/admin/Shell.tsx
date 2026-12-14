import Link from "next/link";
import { logout } from "./actions";
import { sectionInfo } from "./sections";
import { requireAdmin } from "@/lib/auth";

/** Sidebar + content frame for every signed-in admin page. Also enforces the login. */
export default async function Shell({ active, children }: { active: string; children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="adm__frame">
      <aside className="adm__side">
        <Link href="/admin" className="adm__brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/brand/mark/mark-green.svg" alt="" />
          Admin
        </Link>
        <nav>
          <p>Content</p>
          {Object.entries(sectionInfo).map(([key, s]) => (
            <Link key={key} href={`/admin/section/${key}`} aria-current={active === key ? "page" : undefined}>
              {s.label}
            </Link>
          ))}
          <p>Blog</p>
          <Link href="/admin/posts" aria-current={active === "posts" ? "page" : undefined}>
            Blog posts
          </Link>
          <Link href="/admin/posts/new" aria-current={active === "new" ? "page" : undefined}>
            Write a new post
          </Link>
        </nav>
        <div className="adm__foot">
          <a href="/" target="_blank" rel="noopener">
            View website ↗
          </a>
          <form action={logout}>
            <button type="submit">Log out</button>
          </form>
        </div>
      </aside>
      <div className="adm__main">{children}</div>
    </div>
  );
}
