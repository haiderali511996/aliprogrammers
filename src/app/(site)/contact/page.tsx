import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHead } from "@/components/sections";
import { getSite } from "@/lib/content";
import { safeHref } from "@/lib/text";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return { ...seo.contact, alternates: { canonical: "/contact" } };
}

export default async function Contact() {
  const { contact, settings } = await getSite();
  const socials = settings.socials.filter((s) => safeHref(s.href));
  return (
    <>
      <PageHead kicker="Contact us" title={contact.heading} lead={contact.lead} />
      <section className="section section--flush wrap contact">
        <ContactForm email={settings.email} projectTypes={contact.projectTypes} />
        <aside className="contact__side">
          <div>
            <p className="label">Email</p>
            <a className="contact__mail" href={`mailto:${settings.email}`}>
              {settings.email}
            </a>
          </div>
          <div>
            <p className="label">Phone</p>
            <ul>
              {settings.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/[^+\d]/g, "")}`}>{p}</a>
                </li>
              ))}
            </ul>
          </div>
          {settings.addresses.map((a) => (
            <div key={a.label}>
              <p className="label">{a.label}</p>
              <address>{a.address}</address>
            </div>
          ))}
          {socials.length > 0 && (
            <div>
              <p className="label">Elsewhere</p>
              <ul>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={safeHref(s.href)} target="_blank" rel="noopener">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
