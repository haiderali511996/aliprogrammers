import Link from "next/link";
import type { Site } from "@/lib/content";
import { nav } from "@/lib/nav";
import { safeHref } from "@/lib/text";

export default function Footer({ site }: { site: Site }) {
  const { settings } = site;
  const socials = settings.socials.filter((s) => safeHref(s.href));
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <p className="footer__lead">{settings.description}</p>
          <div className="footer__cols">
            <div>
              <h2 className="label">Pages</h2>
              <ul>
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href}>{n.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label">Offices</h2>
              <ul>
                {settings.addresses.map((a) => (
                  <li key={a.label} className="footer__addr">
                    <b>{a.label}</b>
                    {a.address}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label">Contact</h2>
              <ul>
                {settings.phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${p.replace(/[^+\d]/g, "")}`}>{p}</a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={safeHref(s.href)} rel="noopener" target="_blank">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="footer__word" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/brand/mark/mark-green.svg" alt="" />
          Ali<em>Programmers</em>
        </p>
        <div className="footer__base">
          <span>© {settings.copyright}</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
