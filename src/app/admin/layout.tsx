import type { Metadata } from "next";
import { Suspense } from "react";
import "./admin.css";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="adm">
      <Suspense fallback={<p className="adm__loading">Loading…</p>}>{children}</Suspense>
    </div>
  );
}
