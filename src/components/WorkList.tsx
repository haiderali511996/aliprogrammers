"use client";

import { useRef, useState } from "react";
import Art from "./Art";
import { projects } from "@/content/site";

/** Project index. On pointer devices a cover follows the cursor. */
export default function WorkList() {
  const [active, setActive] = useState(-1);
  const float = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !float.current) return;
    float.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 120}px, 0)`;
  };

  return (
    <div className="worklist" onPointerMove={move} onPointerLeave={() => setActive(-1)}>
      <ol>
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className={`work${active === i ? " is-active" : ""}${active > -1 && active !== i ? " is-dim" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            data-reveal
          >
            <div className="work__thumb">
              <Art variant={p.art} />
            </div>
            <span className="work__no">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="work__title">
              {p.title}
              {p.sample && <span className="tag">Sample</span>}
            </h3>
            <p className="work__sum">{p.summary}</p>
            <ul className="work__scope">
              {p.scope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <span className="work__meta">
              {p.kind} · {p.year}
            </span>
          </li>
        ))}
      </ol>

      <div ref={float} className={`floater${active > -1 ? " is-on" : ""}`} aria-hidden="true">
        {projects.map((p, i) => (
          <div key={p.slug} className={`floater__item${active === i ? " is-on" : ""}`}>
            <Art variant={p.art} />
          </div>
        ))}
      </div>
    </div>
  );
}
