import type { Project } from "@/content/site";

/** Abstract cover art drawn in SVG, one composition per project. */
export default function Art({ variant }: { variant: Project["art"] }) {
  const paper = "#f5f6ef";
  const ink = "#0d100a";
  const hot = "#87a704";

  return (
    <svg className="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="">
      {variant === "orbit" && (
        <>
          <rect width="400" height="300" fill={hot} />
          {[130, 100, 70, 40].map((r) => (
            <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={ink} strokeWidth="1.5" />
          ))}
          <circle cx="200" cy="150" r="18" fill={ink} />
          <circle cx="292" cy="58" r="12" fill={paper} />
          <circle cx="100" cy="150" r="7" fill={ink} />
        </>
      )}
      {variant === "bars" && (
        <>
          <rect width="400" height="300" fill={paper} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={48 + i * 46}
              y={230 - [60, 110, 80, 170, 130, 190, 100][i]}
              width="28"
              height={[60, 110, 80, 170, 130, 190, 100][i]}
              fill={i === 5 ? hot : ink}
            />
          ))}
          <line x1="30" y1="230" x2="370" y2="230" stroke={ink} strokeWidth="1.5" />
        </>
      )}
      {variant === "arcs" && (
        <>
          <rect width="400" height="300" fill="#171a13" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${-20 + i * 30} 320 A ${220 - i * 30} ${220 - i * 30} 0 0 1 ${420 - i * 30} 320`}
              fill="none"
              stroke={i === 2 ? hot : paper}
              strokeWidth={i === 2 ? 10 : 1.5}
            />
          ))}
          <circle cx="320" cy="70" r="22" fill={paper} />
        </>
      )}
      {variant === "grid" && (
        <>
          <rect width="400" height="300" fill="#dde1cf" />
          {Array.from({ length: 48 }, (_, k) => {
            const c = k % 8;
            const r = Math.floor(k / 8);
            const on = [3, 10, 12, 21, 26, 29, 35, 44].includes(k);
            const big = k === 19;
            return (
              <rect
                key={k}
                x={36 + c * 42}
                y={30 + r * 42}
                width="30"
                height="30"
                rx={on ? 15 : 0}
                fill={big ? hot : on ? ink : "none"}
                stroke={ink}
                strokeWidth="1.2"
              />
            );
          })}
        </>
      )}
    </svg>
  );
}
