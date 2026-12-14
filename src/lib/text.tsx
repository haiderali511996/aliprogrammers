import { Fragment, type ReactNode } from "react";

/** Turns *word* into an italic accent: "Our *services*" -> Our <em>services</em>. */
export function accent(text: string): ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
      <em key={i}>{part.slice(1, -1)}</em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Only allow ordinary web links, so content can never inject script URLs. */
export function safeHref(href: string | undefined | null): string | undefined {
  if (!href) return undefined;
  const h = href.trim();
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(h) ? h : undefined;
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={`${key}-${i}`}>{m[1]}</strong>);
    else if (m[2]) out.push(<i key={`${key}-${i}`}>{m[2]}</i>);
    else {
      const href = safeHref(m[4]);
      out.push(href ? <a key={`${key}-${i}`} href={href}>{m[3]}</a> : m[3]);
    }
    last = m.index + m[0].length;
    i++;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Small, safe Markdown renderer: headings, paragraphs, lists, bold, italic, links. */
export function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <>
      {blocks.map((b, i) => {
        const k = `b${i}`;
        if (b.startsWith("### ")) return <h3 key={k}>{inline(b.slice(4), k)}</h3>;
        if (b.startsWith("## ")) return <h2 key={k}>{inline(b.slice(3), k)}</h2>;
        if (b.startsWith("# ")) return <h2 key={k}>{inline(b.slice(2), k)}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => /^[-*] /.test(l)))
          return <ul key={k}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), `${k}-${j}`)}</li>)}</ul>;
        if (lines.every((l) => /^\d+\. /.test(l)))
          return <ol key={k}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ""), `${k}-${j}`)}</li>)}</ol>;
        if (b.startsWith("> ")) return <blockquote key={k}>{inline(b.replace(/^> ?/gm, ""), k)}</blockquote>;
        return <p key={k}>{inline(lines.join(" "), k)}</p>;
      })}
    </>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
