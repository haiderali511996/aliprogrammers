import type { Metadata } from "next";
import { Cta, PageHead, TeamGrid } from "@/components/sections";
import { getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.team, alternates: { canonical: "/team" } };
}

export default async function Team() {
  const site = await getSite();
  return (
    <>
      <PageHead kicker="Our team" title={site.team.heading} lead={site.team.lead} />
      <section className="section section--flush wrap">
        <TeamGrid members={site.team.members} />
      </section>
      <section className="section section--flush wrap mission">
        <p className="mission__intro" data-reveal>
          {site.about.missionIntro}
        </p>
        <div data-reveal>
          <h2 className="label">Mission</h2>
          <p>{site.about.mission}</p>
        </div>
        <div data-reveal>
          <h2 className="label">Vision</h2>
          <p>{site.about.vision}</p>
        </div>
      </section>
      <Cta contact={site.contact} />
    </>
  );
}
