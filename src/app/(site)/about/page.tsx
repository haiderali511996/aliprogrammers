/* eslint-disable @next/next/no-img-element -- images come from the content store */
import type { Metadata } from "next";
import { Cta, PageHead, Stats, Testimonials } from "@/components/sections";
import { getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.about, alternates: { canonical: "/about" } };
}

export default async function About() {
  const site = await getSite();
  const { about } = site;
  return (
    <>
      <PageHead kicker="About us" title={about.heading} lead={about.lead} />

      <section className="section section--flush wrap about">
        <div className="about__col" data-reveal>
          {about.image && <img className="about__img" src={about.image} alt="Ali Programmers office" />}
        </div>
        <div className="about__col">
          {about.blocks.map((b) => (
            <div key={b.title} className="about__block" data-reveal>
              <h2>{b.title}</h2>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--flush wrap">
        <Stats items={about.stats} />
      </section>

      <section className="section section--tint">
        <div className="wrap principles">
          <p className="label" data-reveal>
            What we deliver
          </p>
          <ul>
            {about.values.map((v) => (
              <li key={v.title} data-reveal>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section wrap mission">
        <p className="mission__intro" data-reveal>
          {about.missionIntro}
        </p>
        <div data-reveal>
          <h2 className="label">Mission</h2>
          <p>{about.mission}</p>
        </div>
        <div data-reveal>
          <h2 className="label">Vision</h2>
          <p>{about.vision}</p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <p className="quotes__lead" data-reveal>
            {site.testimonials.lead}
          </p>
          <Testimonials items={site.testimonials.items} />
        </div>
      </section>
      <Cta contact={site.contact} />
    </>
  );
}
