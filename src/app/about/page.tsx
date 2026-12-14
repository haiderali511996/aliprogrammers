import type { Metadata } from "next";
import Cta from "@/components/Cta";
import PageHead from "@/components/PageHead";
import { principles, services } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "A small team of programmers and designers who build software under one roof.",
};

export default function About() {
  return (
    <>
      <PageHead kicker="About" lead="Ali Programmers is a small software studio. Designers and programmers sit together, so nothing gets lost between the idea and the finished product.">
        People who <em>like</em> building
      </PageHead>

      <section className="section section--flush wrap about">
        <div className="about__col" data-reveal>
          <p className="label">Our view</p>
          <p className="about__big">
            Most software fails for simple reasons: it is slow, it is confusing, or nobody asked the
            people who use it. We fix those three things first.
          </p>
        </div>
        <div className="about__col" data-reveal>
          <p>
            We keep the team small on purpose. You talk directly to the people doing the work, and
            they know your project in detail.
          </p>
          <p>
            We work in the open. You get a private link to the product from the first week, a short
            written update every week, and the full source code at the end.
          </p>
          <ul className="chips">
            {services.map((s) => (
              <li key={s.slug}>{s.title}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap principles">
          <p className="label" data-reveal>
            What you can expect
          </p>
          <ul>
            {principles.map((p) => (
              <li key={p.title} data-reveal>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
