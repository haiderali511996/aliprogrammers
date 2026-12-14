import type { Metadata } from "next";
import Link from "next/link";
import FlowField from "@/components/FlowField";
import WorkList from "@/components/WorkList";
import { Cta, PostList, SectionHead, ServiceRows, Stats, TeamGrid, Testimonials } from "@/components/sections";
import { getPosts, getSite } from "@/lib/content";
import { JsonLd, accent } from "@/lib/text";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { title: { absolute: seo.home.title }, description: seo.home.description, alternates: { canonical: "/" } };
}

export default async function Home() {
  const site = await getSite();
  const posts = (await getPosts()).slice(0, 3);
  const { home, settings } = site;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: settings.name,
          url: settings.url,
          email: settings.email,
          telephone: settings.phones[0],
          description: settings.description,
          address: settings.addresses.map((a) => ({ "@type": "PostalAddress", streetAddress: a.address })),
        }}
      />

      <section className="hero wrap">
        <p className="label hero__kicker">
          <span className="dot" /> {home.hero.kicker}
        </p>
        <h1 className="hero__title">
          <span className="line">
            <span>{accent(home.hero.titleLine1)}</span>
          </span>
          <span className="line">
            <span>
              {accent(home.hero.titleLine2)}
              <b>.</b>
            </span>
          </span>
        </h1>

        <div className="hero__grid">
          <div className="hero__copy">
            <p>{home.hero.text}</p>
            <div className="hero__actions">
              <Link href="/contact" className="btn btn--hot">
                {home.hero.primaryButton} <span aria-hidden="true">→</span>
              </Link>
              <Link href="/portfolio" className="link">
                {home.hero.secondaryButton}
              </Link>
            </div>
          </div>
          <figure className="hero__panel">
            <FlowField />
            <figcaption>
              <span>Fig. 01</span>
              <span>Move your cursor</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1, 2, 3].map((k) => (
            <ul key={k}>
              {home.marquee.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="intro wrap">
        <p className="label" data-reveal>
          {home.intro.label}
        </p>
        <p className="intro__text" data-reveal>
          {accent(home.intro.text)}
        </p>
      </section>

      <section className="section wrap">
        <SectionHead label="(01) Services" title={home.servicesHeading} href="/services" linkText="All services" />
        <ServiceRows items={site.services.items} />
      </section>

      <section className="section section--ink">
        <div className="wrap">
          <SectionHead label="(02) Portfolio" title={home.portfolioHeading} href="/portfolio" linkText="Full portfolio" />
          <WorkList items={site.portfolio.items} />
        </div>
      </section>

      <section className="section wrap">
        <SectionHead label="(03) About" title={home.statsHeading} href="/about" linkText="About us" />
        <Stats items={site.about.stats} />
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <SectionHead label="(04) Reviews" title={home.testimonialsHeading} />
          <Testimonials items={site.testimonials.items} />
        </div>
      </section>

      <section className="section wrap">
        <SectionHead label="(05) Team" title={home.teamHeading} href="/team" linkText="Our team" />
        <TeamGrid members={site.team.members} />
      </section>

      {posts.length > 0 && (
        <section className="section section--flush wrap">
          <SectionHead label="(06) Blog" title={home.blogHeading} href="/blog" linkText="All posts" />
          <PostList posts={posts} />
        </section>
      )}

      <Cta contact={site.contact} />
    </>
  );
}
