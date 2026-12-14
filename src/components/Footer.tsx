import Link from "next/link";
import { nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <p className="footer__lead">
            Good software starts with a <em>conversation</em>.
          </p>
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
              <h2 className="label">Elsewhere</h2>
              <ul>
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href}>{s.label} ↗</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label">Write to us</h2>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <Link href="/contact">Project form</Link>
                </li>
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
          <span>© {site.name}</span>
          <span>Designed and built in-house</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
