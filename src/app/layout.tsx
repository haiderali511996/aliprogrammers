import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSite } from "@/lib/content";

const sans = Bricolage_Grotesque({ variable: "--font-sans", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const { settings, seo } = await getSite();
  let base: URL | undefined;
  try {
    base = new URL(settings.url);
  } catch {}
  return {
    metadataBase: base,
    title: { default: seo.home.title, template: `%s — ${settings.name}` },
    description: seo.home.description,
    openGraph: { siteName: settings.name, type: "website" },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
