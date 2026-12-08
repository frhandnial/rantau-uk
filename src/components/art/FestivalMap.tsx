import Image from "next/image";

/**
 * Illustrated map of Riverside Fields. The venue is fictional, so this is a
 * drawing, not a real map (as the brief requires).
 */
const zones = [
  { n: 1, name: "Main entrance", note: "Gates open 11:00 both days" },
  { n: 2, name: "Jalan Makan", note: "Food street with stalls from every state" },
  { n: 3, name: "Pentas Utama", note: "Main stage" },
  { n: 4, name: "Kampung Kids", note: "Wau-making, congkak and batik for under-12s" },
  { n: 5, name: "Rantau Talks", note: "Talks tent" },
  { n: 6, name: "Pasar Malam", note: "Night market from 18:00" },
  { n: 7, name: "Info & first aid", note: "Lost and found, help point" },
];

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="16" fill="#f5c400" stroke="#080b26" strokeWidth="3" />
      <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill="#0b1033">
        {n}
      </text>
    </g>
  );
}

function Label({ x, y, children, anchor = "start", rotate }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end"; rotate?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize="19"
      fontWeight="700"
      fill="#f5f6fa"
      stroke="#0d241f"
      strokeWidth="4"
      style={{ paintOrder: "stroke" }}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}

/** The map drawing itself. Exported to public/art/map.svg by `npm run art`. */
export function MapDrawing() {
  // Stalls along the Jalan Makan street, both sides.
  const start = { x: 128, y: 112 };
  const end = { x: 388, y: 252 };
  const len = Math.hypot(end.x - start.x, end.y - start.y);
  const u = { x: (end.x - start.x) / len, y: (end.y - start.y) / len };
  const nrm = { x: -u.y, y: u.x };
  const angle = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI;
  const stalls: { x: number; y: number; fill: string }[] = [];
  for (let i = 0; i < 8; i++) {
    const s = 22 + i * 34;
    for (const side of [-1, 1]) {
      stalls.push({
        x: start.x + u.x * s + nrm.x * 24 * side,
        y: start.y + u.y * s + nrm.y * 24 * side,
        fill: (i + (side > 0 ? 1 : 0)) % 2 ? "#f5c400" : "#e0435a",
      });
    }
  }

  // Audience dots in arcs facing the stage.
  const audience: { x: number; y: number }[] = [];
  for (const r of [62, 80, 98, 116]) {
    for (let a = 128; a <= 232; a += 13) {
      const rad = (a * Math.PI) / 180;
      audience.push({ x: 704 + r * Math.cos(rad), y: 210 + r * Math.sin(rad) });
    }
  }

  return (
    <svg
      viewBox="0 0 800 520"
      xmlns="http://www.w3.org/2000/svg"
      width="800"
      height="520"
      fontFamily="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif"
    >
      <rect width="800" height="520" fill="#14352f" />
      <g stroke="#1d4a40" strokeWidth="2" strokeLinecap="round">
        {[
          [40, 150], [170, 40], [300, 170], [470, 120], [600, 300], [720, 380], [90, 300], [360, 360],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}l6-10 6 10M${x + 26} ${y + 14}l5-8 5 8`} fill="none" />
        ))}
      </g>

      {/* river */}
      <path d="M0 438c120-34 230 30 370 4s260-58 430 6v72H0Z" fill="#1d3e78" />
      <path d="M40 470c60-14 110 10 170 0M300 476c70-16 120 6 190-6M560 470c60-12 120 4 200-4" stroke="#4d76c4" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
      <text x="66" y="500" fontSize="14" fontStyle="italic" fill="#b9bdd6">
        river
      </text>

      {/* footpaths */}
      <g fill="none" stroke="#e9ddbf" strokeOpacity="0.5" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round">
        <path d="M96 78C200 120 300 190 400 252" />
        <path d="M400 252c80-20 160-40 230-42" />
        <path d="M400 252c-60 40-110 70-150 92" />
        <path d="M400 252c40 40 80 70 110 96" />
        <path d="M400 252c60-70 110-120 160-150" />
        <path d="M96 78c80-20 170-10 250 40" />
      </g>

      {/* trees */}
      <g fill="#235445">
        {[
          [36, 214, 18], [58, 268, 14], [30, 330, 16], [300, 54, 16], [430, 46, 20], [764, 56, 18],
          [776, 300, 16], [648, 352, 14], [128, 392, 14], [700, 410, 12],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>

      {/* 1 entrance gate */}
      <g>
        <rect x="52" y="44" width="9" height="42" rx="2" fill="#e9ddbf" />
        <rect x="96" y="44" width="9" height="42" rx="2" fill="#e9ddbf" />
        <path d="M50 50c12-26 46-26 58 0" fill="none" stroke="#f5c400" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* 2 Jalan Makan stalls */}
      <g>
        {stalls.map((s, i) => (
          <rect
            key={i}
            x={s.x - 11}
            y={s.y - 8}
            width="22"
            height="16"
            rx="3"
            fill={s.fill}
            stroke="#080b26"
            strokeWidth="1.5"
            transform={`rotate(${angle.toFixed(1)} ${s.x.toFixed(1)} ${s.y.toFixed(1)})`}
          />
        ))}
      </g>

      {/* 3 main stage */}
      <g>
        {audience.map((p, i) => (
          <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="3.2" fill="#b9bdd6" opacity="0.75" />
        ))}
        <rect x="704" y="158" width="34" height="104" rx="4" fill="#222a63" />
        <path d="M704 165a45 45 0 0 0 0 90Z" fill="#f5c400" />
      </g>

      {/* 4 Kampung Kids */}
      <g>
        <ellipse cx="572" cy="84" rx="62" ry="32" fill="#e9d7a6" opacity="0.9" />
        <g stroke="#f5f6fa" strokeOpacity="0.6" strokeWidth="1.5" fill="none" strokeDasharray="2 4">
          <path d="M540 84c-6-20 0-34-8-50M580 80c4-18-2-30 6-48M612 86c8-16 4-30 14-44" />
        </g>
        <path d="M532 18l9 10-9 12-9-12Z" fill="#e0435a" />
        <path d="M586 16l8 9-8 11-8-11Z" fill="#f5c400" />
        <path d="M626 28l8 9-8 11-8-11Z" fill="#f5f6fa" />
      </g>

      {/* 5 Rantau Talks tent */}
      <g>
        <rect x="182" y="338" width="92" height="50" rx="3" fill="#f5f6fa" />
        <path d="M172 342 228 306l56 36Z" fill="#b9bdd6" />
        <rect x="218" y="360" width="20" height="28" fill="#222a63" />
      </g>

      {/* 6 Pasar Malam */}
      <g>
        {[0, 1, 2, 3].map((c) =>
          [0, 1].map((r) => (
            <rect
              key={`${c}-${r}`}
              x={448 + c * 42}
              y={350 + r * 34}
              width="30"
              height="20"
              rx="3"
              fill={(c + r) % 2 ? "#f5c400" : "#e0435a"}
              stroke="#080b26"
              strokeWidth="1.5"
            />
          )),
        )}
        <path d="M440 342l22 10 22-10 22 10 22-10 22 10 22-10 22 10 22-10" fill="none" stroke="#e9ddbf" strokeOpacity="0.6" strokeWidth="1.5" />
        {[440, 462, 484, 506, 528, 550, 572, 594, 616].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 352 : 342} r="3.5" fill="#ffe38a" />
        ))}
      </g>

      {/* 7 info and first aid */}
      <g>
        <rect x="318" y="98" width="40" height="30" rx="5" fill="#f5f6fa" />
        <path d="M338 104v18M329 113h18" stroke="#b4182d" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* compass */}
      <g transform="translate(748 470)">
        <circle r="20" fill="#080b26" opacity="0.7" />
        <path d="M0-14 6 4 0 0-6 4Z" fill="#f5c400" />
        <text y="16" textAnchor="middle" fontSize="11" fontWeight="800" fill="#f5f6fa">
          N
        </text>
      </g>

      {/* badges and labels */}
      <Badge x={130} y={56} n={1} />
      <Label x={150} y={61}>Entrance</Label>
      <Badge x={232} y={136} n={2} />
      <Label x={252} y={141}>Jalan Makan</Label>
      <Badge x={704} y={292} n={3} />
      <Label x={686} y={297} anchor="end">Pentas Utama</Label>
      <Badge x={526} y={140} n={4} />
      <Label x={546} y={146}>Kampung Kids</Label>
      <Badge x={300} y={364} n={5} />
      <Label x={286} y={412} anchor="middle">Rantau Talks</Label>
      <Badge x={640} y={372} n={6} />
      <Label x={534} y={330} anchor="middle">Pasar Malam</Label>
      <Badge x={376} y={96} n={7} />
      <Label x={396} y={101}>Info</Label>
    </svg>
  );
}

/** Map + legend as shown on the page (the drawing is a static image, so it costs no JavaScript). */
export function FestivalMap() {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
        <Image
          src="/art/map.svg"
          alt="Illustrated map of Riverside Fields (fictional venue): the main entrance at the top left, the Jalan Makan food street running to the centre, the main stage on the right, Kampung Kids at the top, the Rantau Talks tent at the bottom left and the Pasar Malam by the river."
          width={800}
          height={520}
          unoptimized
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-4">
        <ol className="grid gap-x-6 gap-y-2 text-sm text-haze sm:grid-cols-2">
          {zones.map((z) => (
            <li key={z.n} className="flex gap-3">
              <span className="grid size-6 flex-none place-items-center rounded-full bg-sun text-xs font-extrabold text-navy">
                {z.n}
              </span>
              <span>
                <strong className="font-semibold text-mist">{z.name}</strong> — {z.note}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-haze">Illustrative map. Riverside Fields is a fictional venue.</p>
      </figcaption>
    </figure>
  );
}
