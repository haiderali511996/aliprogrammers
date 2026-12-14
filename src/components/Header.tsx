"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/nav";

export default function Header({ name, email }: { name: string; email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="header__bar wrap">
        <Link href="/" className="logo" onClick={() => setOpen(false)} aria-label={`${name} home`}>
          {/* transparent mark, no background box */}
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img className="logo__mark" src="/brand/mark/mark-green.svg" alt="" width={36} height={87} />
          <span className="logo__text">
            <b>Ali</b>
            <em>Programmers</em>
          </span>
        </Link>

        <nav className="header__nav" aria-label="Main">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="navlink"
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
            >
              <sup>{String(i + 1).padStart(2, "0")}</sup>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn btn--small header__cta">
          Get a quote
        </Link>

        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className="menu" hidden={!open}>
        <nav className="menu__nav wrap" aria-label="Mobile">
          {nav.map((item, i) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ "--i": i } as React.CSSProperties}>
              <sup>{String(i + 1).padStart(2, "0")}</sup>
              {item.label}
            </Link>
          ))}
          <a className="menu__mail" href={`mailto:${email}`}>
            {email}
          </a>
        </nav>
      </div>
    </header>
  );
}
