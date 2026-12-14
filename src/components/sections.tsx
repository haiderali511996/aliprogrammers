/* eslint-disable @next/next/no-img-element -- images come from the content store */
import Link from "next/link";
import type { Post, Site } from "@/lib/content";
import { accent, formatDate, safeHref } from "@/lib/text";

export function PageHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <section className="pagehead wrap">
      <p className="label pagehead__kicker">{kicker}</p>
      <h1 className="display">{accent(title)}</h1>
      {lead && <p className="pagehead__lead">{lead}</p>}
    </section>
  );
}

export function SectionHead({ label, title, href, linkText }: { label: string; title: string; href?: string; linkText?: string }) {
  return (
    <header className="section__head" data-reveal>
      <p className="label">{label}</p>
      <h2 className="display">{accent(title)}</h2>
      {href && (
        <Link href={href} className="link">
          {linkText}
        </Link>
      )}
    </header>
  );
}

export function ServiceRows({ items }: { items: Site["services"]["items"] }) {
  return (
    <ul className="rows">
      {items.map((s, i) => (
        <li key={s.title} className="row" data-reveal>
          <div className="row__head">
            <span className="row__no">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="row__title">{s.title}</h3>
            <p className="row__sum">{s.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Stats({ items }: { items: Site["about"]["stats"] }) {
  return (
    <ul className="stats">
      {items.map((s) => (
        <li key={s.label} data-reveal>
          <b>{s.value}</b>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Testimonials({ items }: { items: Site["testimonials"]["items"] }) {
  return (
    <ul className="quotes">
      {items.map((t) => (
        <li key={t.name} data-reveal>
          <blockquote>{t.quote}</blockquote>
          <p className="quotes__who">
            {t.photo ? <img src={t.photo} alt="" loading="lazy" /> : <i aria-hidden="true">{t.name.slice(0, 1)}</i>}
            <span>
              <b>{t.name}</b>
              {t.role}
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function TeamGrid({ members }: { members: Site["team"]["members"] }) {
  return (
    <ul className="team">
      {members.map((m) => (
        <li key={m.name} data-reveal>
          <div className="team__photo">{m.photo && <img src={m.photo} alt={m.name} loading="lazy" />}</div>
          <h3>{m.name}</h3>
          {m.role && <p>{m.role}</p>}
        </li>
      ))}
    </ul>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className="empty">No posts yet.</p>;
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.id} data-reveal>
          <Link href={`/blog/${p.slug}`} className="post">
            <span className="post__meta">
              {formatDate(p.date)}
              {p.author && ` · ${p.author}`}
            </span>
            <h3>{p.title}</h3>
            <p>{p.excerpt}</p>
            <span className="post__more" aria-hidden="true">
              Read →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PortfolioCards({ items }: { items: Site["portfolio"]["items"] }) {
  return (
    <ul className="cards">
      {items.map((p, i) => {
        const href = safeHref(p.url);
        return (
          <li key={p.title} className="card" data-reveal>
            <div className="card__art">{p.image && <img className="art" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />}</div>
            <div className="card__meta">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span>{p.kind}</span>
            </div>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
            {href && (
              <a className="link" href={href} target="_blank" rel="noopener">
                Visit site ↗
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Cta({ contact }: { contact: Site["contact"] }) {
  return (
    <section className="cta">
      <div className="wrap">
        <p className="label">{contact.ctaButton}</p>
        <Link href="/contact" className="cta__link">
          <span>{accent(contact.ctaHeading)}</span>
          <i aria-hidden="true">→</i>
        </Link>
        <p className="cta__note">{contact.ctaText}</p>
      </div>
    </section>
  );
}
