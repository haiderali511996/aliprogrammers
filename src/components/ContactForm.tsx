"use client";

import { useState } from "react";

/**
 * Opens the visitor's email app with the message filled in.
 * Swap `onSubmit` for a server action or form service when one is chosen.
 */
export default function ContactForm({ email, projectTypes }: { email: string; projectTypes: string[] }) {
  const [type, setType] = useState(projectTypes[0] ?? "");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `New project: ${type} — ${f.get("name")}`;
    const body = `${f.get("message")}\n\n—\n${f.get("name")}\n${f.get("email")}\n${f.get("company") || ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset className="form__types">
        <legend className="label">What do you need?</legend>
        <div>
          {projectTypes.map((t) => (
            <label key={t} className={`pick${type === t ? " is-on" : ""}`}>
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form__grid">
        <label className="fld">
          <span className="label">Your name</span>
          <input name="name" required autoComplete="name" placeholder="Full name" />
        </label>
        <label className="fld">
          <span className="label">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </label>
        <label className="fld fld--wide">
          <span className="label">Company (optional)</span>
          <input name="company" autoComplete="organization" placeholder="Company or project name" />
        </label>
        <label className="fld fld--wide">
          <span className="label">Tell us about the project</span>
          <textarea name="message" required rows={5} placeholder="What are you building, and what problem should it solve?" />
        </label>
      </div>

      <div className="form__foot">
        <button type="submit" className="btn btn--hot">
          Send message <span aria-hidden="true">→</span>
        </button>
        <p role="status">
          {sent
            ? "Your email app should now be open with the message ready to send."
            : `Or write directly to ${email}`}
        </p>
      </div>
    </form>
  );
}
