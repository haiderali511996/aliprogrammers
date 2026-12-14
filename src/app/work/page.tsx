import type { Metadata } from "next";
import Art from "@/components/Art";
import Cta from "@/components/Cta";
import PageHead from "@/components/PageHead";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected websites, web applications, mobile apps and automation projects.",
};

export default function Work() {
  return (
    <>
      <PageHead kicker="Work" lead="A selection of what we build: stores, business tools, mobile apps and automation.">
        Selected <em>projects</em>
      </PageHead>
      <section className="section section--flush wrap">
        <ul className="cards">
          {projects.map((p, i) => (
            <li key={p.slug} className="card" data-reveal>
              <div className="card__art">
                <Art variant={p.art} />
              </div>
              <div className="card__meta">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {p.kind} · {p.year}
                </span>
              </div>
              <h2>
                {p.title}
                {p.sample && <span className="tag">Sample</span>}
              </h2>
              <p>{p.summary}</p>
              <ul className="chips">
                {p.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
