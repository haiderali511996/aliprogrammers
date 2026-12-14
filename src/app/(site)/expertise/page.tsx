import type { Metadata } from "next";
import { Cta, PageHead, Stats } from "@/components/sections";
import { getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.expertise, alternates: { canonical: "/expertise" } };
}

export default async function Expertise() {
  const site = await getSite();
  const { expertise } = site;
  return (
    <>
      <PageHead kicker="Expertise" title={expertise.heading} lead={expertise.lead} />
      <section className="section section--flush wrap expertise">
        <p className="expertise__text" data-reveal>
          {expertise.text}
        </p>
        <ul className="techs">
          {expertise.items.map((t, i) => (
            <li key={t} data-reveal>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {t}
            </li>
          ))}
        </ul>
      </section>
      <section className="section section--flush wrap">
        <Stats items={site.about.stats} />
      </section>
      <Cta contact={site.contact} />
    </>
  );
}
