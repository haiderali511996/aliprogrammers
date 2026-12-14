"use client";

import { useState } from "react";
import { services } from "@/content/site";

export default function ServiceRows({ initial = 0 }: { initial?: number }) {
  const [open, setOpen] = useState<number>(initial);

  return (
    <ul className="rows">
      {services.map((s, i) => {
        const isOpen = open === i;
        return (
          <li key={s.slug} id={s.slug} className={`row${isOpen ? " is-open" : ""}`} data-reveal>
            <h3>
              <button
                type="button"
                className="row__head"
                aria-expanded={isOpen}
                aria-controls={`svc-${s.slug}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="row__no">{String(i + 1).padStart(2, "0")}</span>
                <span className="row__title">{s.title}</span>
                <span className="row__sum">{s.summary}</span>
                <span className="row__plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={`svc-${s.slug}`} className="row__body" role="region" aria-label={s.title}>
              <div className="row__inner">
                <p className="row__text">{s.body}</p>
                <ul className="row__list">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <ul className="chips">
                  {s.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
