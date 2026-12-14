import type { Metadata } from "next";
import Cta from "@/components/Cta";
import PageHead from "@/components/PageHead";
import ServiceRows from "@/components/ServiceRows";
import { process } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Web applications, websites, mobile apps, interface design, automation and ongoing care.",
};

export default function Services() {
  return (
    <>
      <PageHead kicker="Services" lead="Six things we do well. Take one, or have us handle the whole product from first idea to launch.">
        Design, code, <em>care</em>
      </PageHead>
      <section className="section section--flush wrap">
        <ServiceRows />
      </section>
      <section className="section wrap">
        <header className="section__head" data-reveal>
          <p className="label">Process</p>
          <h2 className="display">
            How it <em>goes</em>
          </h2>
        </header>
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.title} data-reveal>
              <span className="steps__no">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Cta />
    </>
  );
}
