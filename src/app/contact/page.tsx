import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your project and get honest advice, a rough plan and a price range.",
};

export default function Contact() {
  return (
    <>
      <PageHead kicker="Contact" lead="Tell us what you need. We reply with honest advice, a rough plan and a price range.">
        Start a <em>project</em>
      </PageHead>
      <section className="section section--flush wrap contact">
        <ContactForm />
        <aside className="contact__side">
          <div>
            <p className="label">Email</p>
            <a className="contact__mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <div>
            <p className="label">What happens next</p>
            <ol>
              <li>We read your message and reply.</li>
              <li>A short call to understand the project.</li>
              <li>You receive a written plan and a quote.</li>
            </ol>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            <ul>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href}>{s.label} ↗</a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
