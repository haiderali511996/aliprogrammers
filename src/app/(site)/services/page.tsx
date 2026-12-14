import type { Metadata } from "next";
import { Cta, PageHead, ServiceRows, Testimonials } from "@/components/sections";
import { getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.services, alternates: { canonical: "/services" } };
}

export default async function Services() {
  const site = await getSite();
  return (
    <>
      <PageHead kicker="Our services" title={site.services.heading} lead={site.services.lead} />
      <section className="section section--flush wrap">
        <ServiceRows items={site.services.items} />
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
