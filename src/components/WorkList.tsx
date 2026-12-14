"use client";

import { useRef, useState } from "react";

/* eslint-disable @next/next/no-img-element -- images come from the content store */
/** Project index. On pointer devices a cover follows the cursor. */
type Item = { title: string; kind: string; summary: string; image: string; url: string };

export default function WorkList({ items }: { items: Item[] }) {
  const [active, setActive] = useState(-1);
  const float = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !float.current) return;
    float.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 120}px, 0)`;
  };

  return (
    <div className="worklist" onPointerMove={move} onPointerLeave={() => setActive(-1)}>
      <ol>
        {items.map((p, i) => (
          <li
            key={p.title}
            className={`work${active === i ? " is-active" : ""}${active > -1 && active !== i ? " is-dim" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            data-reveal
          >
            <div className="work__thumb">{p.image && <img src={p.image} alt="" loading="lazy" />}</div>
            <span className="work__no">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="work__title">
              {p.title}
            </h3>
            <p className="work__sum">{p.summary}</p>
            <span className="work__meta">{p.kind}</span>
          </li>
        ))}
      </ol>

      <div ref={float} className={`floater${active > -1 ? " is-on" : ""}`} aria-hidden="true">
        {items.map((p, i) => (
          <div key={p.title} className={`floater__item${active === i ? " is-on" : ""}`}>
            {p.image && <img src={p.image} alt="" />}
          </div>
        ))}
      </div>
    </div>
  );
}
