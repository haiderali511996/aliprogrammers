import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RevealObserver from "@/components/RevealObserver";
import { getSite } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {/* Header and RevealObserver read the pathname; Suspense lets pages for
          slugs created after the build (new blog posts) render on demand. */}
      <Suspense fallback={<div className="header" aria-hidden="true" />}>
        <Header name={site.settings.name} email={site.settings.email} />
      </Suspense>
      <main id="main">{children}</main>
      <Footer site={site} />
      <Suspense fallback={null}>
        <RevealObserver />
      </Suspense>
    </>
  );
}
