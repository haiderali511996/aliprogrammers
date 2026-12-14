import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";
import { adminConfigured, isAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="adm__login">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
      <img src="/brand/mark/mark-green.svg" alt="" />
      <h1>Admin login</h1>
      {adminConfigured() ? (
        <LoginForm />
      ) : (
        <p className="adm__msg adm__msg--bad">
          The admin panel is switched off. Set an <code>ADMIN_PASSWORD</code> environment variable (at least 8
          characters) on the server and restart the site.
        </p>
      )}
    </div>
  );
}
