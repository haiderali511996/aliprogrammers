"use client";

import { useState, useTransition } from "react";
import { deletePost, savePost, type Result } from "../actions";
import { ImageField } from "../JsonEditor";
import type { Post } from "@/lib/content";

export default function PostForm({ post }: { post: Post }) {
  const [cover, setCover] = useState(post.cover);
  const [seoTitle, setSeoTitle] = useState(post.seoTitle);
  const [seoDescription, setSeoDescription] = useState(post.seoDescription);
  const [status, setStatus] = useState<Result | null>(null);
  const [saving, start] = useTransition();
  const isNew = post.id === "new";

  return (
    <form
      className="adm__editor"
      action={(fd) =>
        start(async () => {
          setStatus(await savePost(post.id, fd));
        })
      }
    >
      <div className="adm__group">
        <label className="adm__field">
          <span className="adm__label">Title</span>
          <input type="text" name="title" defaultValue={post.title} required maxLength={200} />
        </label>
        <label className="adm__field">
          <span className="adm__label">Web address (slug)</span>
          <input type="text" name="slug" defaultValue={post.slug} placeholder="leave empty to create it from the title" />
        </label>
        <div className="adm__cols">
          <label className="adm__field">
            <span className="adm__label">Author</span>
            <input type="text" name="author" defaultValue={post.author} />
          </label>
          <label className="adm__field">
            <span className="adm__label">Date</span>
            <input type="date" name="date" defaultValue={post.date} />
          </label>
        </div>
        <label className="adm__field">
          <span className="adm__label">Short summary (shown in the blog list)</span>
          <textarea name="excerpt" rows={2} defaultValue={post.excerpt} maxLength={400} />
        </label>
        <div className="adm__field">
          <span className="adm__label">Cover image</span>
          <ImageField value={cover} onChange={setCover} name="cover" />
        </div>
        <label className="adm__field">
          <span className="adm__label">Article</span>
          <textarea name="body" rows={22} defaultValue={post.body} className="adm__body" />
          <small>
            Leave an empty line between paragraphs. Start a line with <code>## </code> for a heading, <code>- </code> for a
            list item. Use <code>**bold**</code> and <code>[link text](https://…)</code>.
          </small>
        </label>

        <div className="adm__fieldset">
          <span className="adm__label">SEO</span>
          <div className="adm__group">
            <label className="adm__field">
              <span className="adm__label">SEO title ({seoTitle.length}/60)</span>
              <input type="text" name="seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="leave empty to use the post title" maxLength={120} />
            </label>
            <label className="adm__field">
              <span className="adm__label">SEO description ({seoDescription.length}/160)</span>
              <textarea name="seoDescription" rows={2} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} placeholder="leave empty to use the short summary" maxLength={320} />
            </label>
          </div>
        </div>

        <label className="adm__check">
          <input type="checkbox" name="published" defaultChecked={post.published} /> Published (visible on the website)
        </label>
      </div>

      <div className="adm__bar">
        <button type="submit" className="adm__btn" disabled={saving}>
          {saving ? "Saving…" : isNew ? "Create post" : "Save post"}
        </button>
        {status && <span role="status" className={status.ok ? "adm__msg adm__msg--ok" : "adm__msg adm__msg--bad"}>{status.message}</span>}
        {!isNew && (
          <button
            type="button"
            className="adm__btn adm__btn--danger"
            onClick={() => {
              if (confirm("Delete this post? This cannot be undone.")) start(() => deletePost(post.id));
            }}
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
