"use client";
/* eslint-disable @next/next/no-img-element -- previews of content images */

import { useRef, useState, useTransition } from "react";
import { saveSection, uploadImage } from "./actions";

type Json = string | number | boolean | Json[] | { [k: string]: Json };

const LABELS: Record<string, string> = {
  href: "Link (URL)",
  url: "Link (URL)",
  seo: "SEO",
  ctaHeading: "Call-to-action heading",
  ctaText: "Call-to-action text",
  ctaButton: "Call-to-action label",
  titleLine1: "Headline, line 1",
  titleLine2: "Headline, line 2",
};
const label = (k: string) =>
  LABELS[k] ?? k.replace(/([a-z])([A-Z0-9])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])/g, (m) => m.toLowerCase());

const isImageKey = (k: string) => /image|photo|cover|logo/i.test(k);
const isLongKey = (k: string) => /text|lead|quote|summary|description|mission|vision|address|body|intro/i.test(k);

function blank(t: Json): Json {
  if (Array.isArray(t)) return [];
  if (typeof t === "object" && t !== null) return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, blank(v)]));
  return typeof t === "number" ? 0 : typeof t === "boolean" ? false : "";
}

export function ImageField({ value, onChange, name }: { value: string; onChange: (v: string) => void; name?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const [busy, start] = useTransition();
  const pick = (file?: File) => {
    if (!file) return;
    const fd = new FormData();
    fd.set("file", file);
    start(async () => {
      const r = await uploadImage(fd);
      setMsg(r.ok ? "" : r.message);
      if (r.ok && r.url) onChange(r.url);
      if (input.current) input.current.value = "";
    });
  };
  return (
    <div className="adm__image">
      {value ? <img src={value} alt="" /> : <span className="adm__noimg">No image</span>}
      <div>
        <input type="text" name={name} value={value} onChange={(e) => onChange(e.target.value)} placeholder="/images/… or upload" />
        <div className="adm__row">
          <button type="button" className="adm__btn adm__btn--ghost" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? "Uploading…" : "Upload image"}
          </button>
          {value && (
            <button type="button" className="adm__btn adm__btn--ghost" onClick={() => onChange("")}>
              Remove
            </button>
          )}
        </div>
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" hidden onChange={(e) => pick(e.target.files?.[0])} />
        {msg && <p className="adm__msg adm__msg--bad">{msg}</p>}
      </div>
    </div>
  );
}

function Field({ k, value, template, onChange }: { k: string; value: Json; template: Json; onChange: (v: Json) => void }) {
  if (typeof value === "string") {
    if (isImageKey(k)) return <ImageField value={value} onChange={onChange} />;
    if (isLongKey(k) || value.length > 90)
      return <textarea value={value} rows={Math.min(12, Math.max(3, Math.ceil(value.length / 90)))} onChange={(e) => onChange(e.target.value)} />;
    return <input type="text" value={value} onChange={(e) => onChange(e.target.value)} />;
  }
  if (typeof value === "number") return <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />;
  if (typeof value === "boolean") return <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />;

  if (Array.isArray(value)) {
    const tItem: Json = Array.isArray(template) && template.length ? template[0] : "";
    const set = (i: number, v: Json) => onChange(value.map((x, j) => (j === i ? v : x)));
    const move = (i: number, d: number) => {
      const next = [...value];
      const [it] = next.splice(i, 1);
      next.splice(i + d, 0, it);
      onChange(next);
    };
    const simple = typeof tItem !== "object";
    return (
      <div className={`adm__list${simple ? " adm__list--simple" : ""}`}>
        {value.map((item, i) => (
          <div key={i} className="adm__item">
            <div className="adm__itemhead">
              <b>
                {label(k).replace(/s$/, "")} {i + 1}
              </b>
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                ↑
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label="Move down">
                ↓
              </button>
              <button type="button" className="adm__del" onClick={() => onChange(value.filter((_, j) => j !== i))}>
                Remove
              </button>
            </div>
            <Field k={simple ? k : ""} value={item} template={tItem} onChange={(v) => set(i, v)} />
          </div>
        ))}
        <button type="button" className="adm__btn adm__btn--ghost" onClick={() => onChange([...value, blank(tItem)])}>
          + Add {label(k).replace(/s$/, "").toLowerCase()}
        </button>
      </div>
    );
  }

  const t = (typeof template === "object" && template !== null && !Array.isArray(template) ? template : {}) as { [k: string]: Json };
  return (
    <div className="adm__group">
      {Object.entries(value).map(([key, v]) => {
        const nested = typeof v === "object";
        return (
          <div key={key} className={nested ? "adm__fieldset" : "adm__field"}>
            <span className="adm__label">{label(key)}</span>
            <Field k={key} value={v} template={t[key] ?? v} onChange={(nv) => onChange({ ...value, [key]: nv })} />
          </div>
        );
      })}
    </div>
  );
}

export default function JsonEditor({ sectionKey, initial, template }: { sectionKey: string; initial: unknown; template: unknown }) {
  const [value, setValue] = useState<Json>(initial as Json);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [saving, start] = useTransition();

  const save = () =>
    start(async () => {
      const r = await saveSection(sectionKey, JSON.stringify(value));
      setStatus(r);
      if (r.ok) setDirty(false);
    });

  return (
    <form
      className="adm__editor"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <Field
        k={sectionKey}
        value={value}
        template={template as Json}
        onChange={(v) => {
          setValue(v);
          setDirty(true);
          setStatus(null);
        }}
      />
      <div className="adm__bar">
        <button type="submit" className="adm__btn" disabled={saving || !dirty}>
          {saving ? "Saving…" : "Save changes"}
        </button>
        <span role="status" className={status ? (status.ok ? "adm__msg adm__msg--ok" : "adm__msg adm__msg--bad") : "adm__msg"}>
          {status ? status.message : dirty ? "You have unsaved changes." : ""}
        </span>
      </div>
    </form>
  );
}
