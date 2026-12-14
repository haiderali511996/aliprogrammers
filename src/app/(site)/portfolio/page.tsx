import type { Metadata } from "next";
import { Cta, PageHead, PortfolioCards } from "@/components/sections";
import { getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.portfolio, alternates: { canonical: "/portfolio" } };
}

export default async function Portfolio() {
  const site = await getSite();
  return (
    <>
      <PageHead kicker="Our portfolio" title={site.portfolio.heading} lead={site.portfolio.lead} />
      <section className="section section--flush wrap">
        <PortfolioCards items={site.portfolio.items} />
      </section>
      <Cta contact={site.contact} />
    </>
  );
}
