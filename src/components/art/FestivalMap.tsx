/**
 * Illustrated site plan of Riverside Fields. The venue is fictional, so this is a
 * drawing, not a real map (as the brief requires).
 * `MapDrawing` is exported to public/art/map.svg by `npm run art`.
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

/** Small deterministic random generator, so the drawing is the same on every export. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

const SHIRTS = ["#b4182d", "#0b1033", "#f5c400", "#2f6b4f", "#2f64b5", "#e0662f", "#7a3e8e", "#f5f6fa"];

function Person({ x, y, c }: { x: number; y: number; c: number }) {
  return <use href="#person" x={r1(x)} y={r1(y)} fill={SHIRTS[c % SHIRTS.length]} />;
}

function Tree({ x, y, s = 1, c = 0 }: { x: number; y: number; s?: number; c?: number }) {
  return <use href={c % 2 ? "#tree-b" : "#tree-a"} transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(s)})`} />;
}

/** A marquee seen from above and slightly in front: two roof slopes and a front wall. */
function Tent({
  x,
  y,
  w,
  d,
  roof,
  shade,
  stripes = true,
}: {
  x: number;
  y: number;
  w: number;
  d: number;
  roof: string;
  shade: string;
  stripes?: boolean;
}) {
  const half = d / 2;
  const n = Math.max(3, Math.round(w / 11));
  const step = w / n;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M6 ${d + 12}h${w}l14-10V${half - 6}l-14-8Z`} fill="#10240f" opacity="0.22" />
      {/* front wall and opening */}
      <rect x="2" y={d - 2} width={w - 4} height="14" fill="#efe6d2" />
      <rect x={w * 0.16} y={d} width={w * 0.68} height="12" fill="#3a2a22" />
      <path d={`M2 ${d}v12M${w - 2} ${d}v12`} stroke="#8d8271" strokeWidth="2.5" />
      {/* roof: far slope darker, near slope lighter */}
      <path d={`M0 ${half}L10 0H${w - 10}L${w} ${half}Z`} fill={shade} />
      <path d={`M0 ${half}H${w}V${d}H0Z`} fill={roof} />
      {stripes
        ? Array.from({ length: Math.floor(n / 2) }, (_, i) => (
            <rect key={i} x={r1(step * (i * 2 + 1))} y={half} width={r1(step)} height={half} fill="#fff" opacity="0.38" />
          ))
        : null}
      <path d={`M0 ${half}H${w}`} stroke="#fff" strokeWidth="1.6" opacity="0.8" />
      {/* scalloped valance */}
      <path
        d={`M0 ${d}${Array.from({ length: n }, () => `q${r1(step / 2)} 8 ${r1(step)} 0`).join("")}`}
        fill={roof}
      />
    </g>
  );
}

function Lights({ points }: { points: [number, number][] }) {
  const spans = points.slice(1).map((to, i) => ({ from: points[i], to }));
  return (
    <g>
      {spans.map(({ from, to }) => {
        const mx = (from[0] + to[0]) / 2;
        const my = (from[1] + to[1]) / 2 + 16;
        return (
          <g key={`${from}${to}`}>
            <path d={`M${from[0]} ${from[1]}Q${mx} ${my} ${to[0]} ${to[1]}`} fill="none" stroke="#4a3b30" strokeWidth="1.4" />
            {[0.2, 0.4, 0.6, 0.8].map((t) => {
              const x = (1 - t) ** 2 * from[0] + 2 * (1 - t) * t * mx + t * t * to[0];
              const y = (1 - t) ** 2 * from[1] + 2 * (1 - t) * t * my + t * t * to[1];
              return <use key={t} href="#bulb" x={r1(x)} y={r1(y + 3)} />;
            })}
          </g>
        );
      })}
      {points.map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y - 3}v30`} stroke="#5b4636" strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
}

/** Numbered name plate for a zone. */
function Plate({ x, y, n, text }: { x: number; y: number; n: number; text: string }) {
  const width = 54 + text.length * 11.4;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y="-17" width={width} height="38" rx="19" fill="#0b1033" opacity="0.28" />
      <rect x={-width / 2} y="-21" width={width} height="38" rx="19" fill="#fff" stroke="#0b1033" strokeWidth="2" />
      <circle cx={-width / 2 + 19} cy="-2" r="15" fill="#f5c400" stroke="#0b1033" strokeWidth="2" />
      <text x={-width / 2 + 19} y="4" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0b1033">
        {n}
      </text>
      <text x={-width / 2 + 41} y="4.5" fontSize="19" fontWeight="800" fill="#0b1033">
        {text}
      </text>
    </g>
  );
}

export function MapDrawing() {
  const rand = seeded(11);

  // Crowd in front of the main stage.
  const crowd: { x: number; y: number; c: number }[] = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 15; col++) {
      const x = 872 + col * 18 + (rand() - 0.5) * 9 + (row % 2) * 8;
      const y = 292 + row * 19 + (rand() - 0.5) * 8;
      if (rand() > 0.12 + row * 0.07) crowd.push({ x, y, c: Math.floor(rand() * 8) });
    }
  }

  // People walking along the paths.
  const walkers: { x: number; y: number; c: number }[] = [];
  const strolls: [number, number, number, number, number][] = [
    [134, 130, 134, 245, 7],
    [165, 262, 520, 262, 18],
    [530, 280, 585, 360, 6],
    [640, 380, 850, 330, 11],
    [560, 420, 520, 535, 6],
    [545, 528, 1120, 528, 26],
    [330, 600, 330, 690, 3],
  ];
  for (const [x1, y1, x2, y2, count] of strolls) {
    for (let i = 0; i < count; i++) {
      const t = (i + rand() * 0.8) / count;
      walkers.push({
        x: x1 + (x2 - x1) * t + (rand() - 0.5) * 18,
        y: y1 + (y2 - y1) * t + (rand() - 0.5) * 12,
        c: Math.floor(rand() * 8),
      });
    }
  }

  // Trees along the edges and in clusters (kept clear of tents and name plates).
  const groves: [number, number, number, number][] = [
    [44, 150, 5, 34],
    [48, 330, 6, 36],
    [40, 520, 5, 34],
    [495, 130, 5, 38],
    [838, 118, 3, 20],
    [1168, 190, 6, 30],
    [1168, 400, 7, 30],
    [1160, 610, 4, 26],
    [150, 636, 6, 40],
    [450, 600, 3, 28],
    [400, 445, 3, 40],
    [738, 430, 4, 34],
    [80, 755, 4, 36],
    [640, 755, 7, 70],
    [1050, 755, 6, 70],
  ];
  const trees: { x: number; y: number; s: number; c: number }[] = [];
  for (const [gx, gy, count, spread] of groves) {
    for (let i = 0; i < count; i++) {
      trees.push({
        x: gx + (rand() - 0.5) * spread * 1.6,
        y: gy + (rand() - 0.5) * spread * 1.6,
        s: 0.7 + rand() * 0.55,
        c: Math.floor(rand() * 2),
      });
    }
  }
  trees.sort((a, b) => a.y - b.y);

  const tufts = Array.from({ length: 260 }, () => ({ x: Math.round(rand() * 1200), y: Math.round(95 + rand() * 540) }));

  const paths = [
    "M134 92V240Q134 262 160 262H520Q548 264 566 300L590 356",
    "M600 370C690 392 760 356 858 330",
    "M572 396C548 440 524 480 520 528",
    "M334 528H1140",
    "M520 528H334",
    "M334 528C300 528 268 524 232 520",
    "M330 528V640",
    "M600 340C634 300 660 276 668 236",
    "M180 262C230 360 270 430 334 528",
  ];

  return (
    <svg
      viewBox="0 0 1200 800"
      width="1200"
      height="800"
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif"
    >
      <defs>
        <pattern id="mown" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="96" height="96" fill="#86b765" />
          <rect width="48" height="96" fill="#8fbf6c" />
        </pattern>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fa6cf" />
          <stop offset="1" stopColor="#2f6f9f" />
        </linearGradient>
        <g id="person">
          <ellipse cx="3" cy="4" rx="6" ry="3" fill="#10240f" opacity="0.25" />
          <path d="M-5 4q0-9 5-9t5 9Z" />
          <circle cx="0" cy="-7" r="3.6" fill="#8a5a3b" />
          <path d="M-3.6-8a3.6 3.6 0 0 1 7.2 0Z" fill="#231815" />
        </g>
        <g id="tree-a">
          <ellipse cx="14" cy="15" rx="22" ry="15" fill="#10240f" opacity="0.26" />
          <path d="M-2 4h5v14h-5Z" fill="#6b4a30" />
          <circle cx="-10" cy="-2" r="15" fill="#3f7a3c" />
          <circle cx="11" cy="-3" r="15" fill="#356b34" />
          <circle cx="0" cy="-13" r="16" fill="#4a8a44" />
          <circle cx="-6" cy="-18" r="8" fill="#62a354" />
        </g>
        <g id="tree-b">
          <ellipse cx="13" cy="14" rx="20" ry="13" fill="#10240f" opacity="0.26" />
          <path d="M-2 4h5v13h-5Z" fill="#6b4a30" />
          <circle cx="0" cy="-6" r="20" fill="#2f6641" />
          <circle cx="-4" cy="-11" r="14" fill="#3b7b4c" />
          <circle cx="-8" cy="-15" r="7" fill="#519160" />
        </g>
        <g id="bulb">
          <circle r="5.5" fill="#ffe38a" opacity="0.35" />
          <circle r="2.6" fill="#fff3b8" />
        </g>
      </defs>

      {/* grass */}
      <rect width="1200" height="800" fill="url(#mown)" />
      <path
        d={tufts.map((t) => `M${t.x} ${t.y}l2-5 2 5`).join("")}
        fill="none"
        stroke="#6d9f50"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* road, pavement and park railing */}
      <rect width="1200" height="58" fill="#5a5d68" />
      <path d="M0 28H1200" stroke="#f5f6fa" strokeWidth="3" strokeDasharray="26 20" />
      <rect y="58" width="1200" height="20" fill="#c9c4ba" />
      <path d="M0 58H1200" stroke="#9b968c" strokeWidth="3" />
      <g>
        {[
          [250, "#b4182d"],
          [520, "#2f64b5"],
          [905, "#f5f6fa"],
          [1090, "#e0662f"],
        ].map(([x, fill]) => (
          <g key={x} transform={`translate(${x} 32)`}>
            <rect x="3" y="4" width="44" height="20" rx="7" fill="#000" opacity="0.25" />
            <rect width="44" height="20" rx="7" fill={fill as string} />
            <rect x="10" y="3" width="18" height="14" rx="3" fill="#20263f" opacity="0.7" />
          </g>
        ))}
      </g>
      <text x="1186" y="22" textAnchor="end" fontSize="15" fontStyle="italic" fill="#e7e5df">
        Example Road
      </text>
      <path d="M0 84H88M182 84H1200" stroke="#2f3b2c" strokeWidth="3" />
      <path d="M0 84H88M182 84H1200" stroke="#2f3b2c" strokeWidth="9" strokeDasharray="2 14" />

      {/* river */}
      <path d="M0 668C150 640 270 700 430 678S700 640 860 672s250 22 340-10V800H0Z" fill="#d8c79a" />
      <path d="M0 680C150 652 270 712 430 690S700 652 860 684s250 22 340-10V736C1100 768 960 746 820 726S560 724 430 742 140 722 0 740Z" fill="url(#water)" />
      <path
        d="M60 706q30-10 62 0M190 716q30-9 60 0M470 710q34-10 66 0M600 696q30-9 60 0M760 704q30-9 62 2M930 718q34-10 68 0M1090 712q26-8 52 0"
        stroke="#cfeaf7"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <g stroke="#4f7a2f" strokeWidth="2" strokeLinecap="round">
        {[30, 118, 232, 420, 556, 905, 1012, 1170].map((x) => (
          <path key={x} d={`M${x} 686l-4-15m4 15v-19m0 19l5-14`} />
        ))}
      </g>
      <g fill="#fff">
        {[
          [520, 716],
          [545, 722],
          [1040, 706],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <ellipse rx="8" ry="5" />
            <circle cx="7" cy="-4" r="3.6" />
            <path d="M10-4h5" stroke="#f5a400" strokeWidth="2.4" />
          </g>
        ))}
      </g>
      <text x="842" y="724" fontSize="18" fontStyle="italic" fontWeight="600" fill="#eaf7ff">
        River
      </text>

      {/* footpaths */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#b3a078" strokeWidth="34">
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g stroke="#e6d9b8" strokeWidth="28">
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>

      {/* central plaza with a wau sculpture */}
      <circle cx="590" cy="372" r="58" fill="#e6d9b8" stroke="#b3a078" strokeWidth="4" />
      <circle cx="590" cy="372" r="40" fill="none" stroke="#c9b98f" strokeWidth="3" strokeDasharray="3 8" />
      <ellipse cx="604" cy="388" rx="24" ry="10" fill="#10240f" opacity="0.22" />
      <path d="M590 392v-28" stroke="#5b4636" strokeWidth="4" />
      <g transform="translate(590 358) scale(0.09)">
        <path d="M0 -376C58 -312 62 -240 0 -178C-62 -240 -58 -312 0 -376Z" fill="#0b1033" />
        <path d="M18 -164C112 -310 352 -320 468 -128C378 -150 300 -128 252 -68C204 -8 112 18 18 -22L78 -93Z" fill="#c61f36" />
        <path d="M-18 -164C-112 -310 -352 -320 -468 -128C-378 -150 -300 -128 -252 -68C-204 -8 -112 18 -18 -22L-78 -93Z" fill="#c61f36" />
        <path d="M0 -149L56 -93L0 -37L-56 -93ZM0 -6L36 62L0 152L-36 62Z" fill="#f5c400" />
        <path d="M-352 34C-262 130 -144 178 0 178C144 178 262 130 352 34C330 232 184 346 0 346C-184 346 -330 232 -352 34Z" fill="#0b1033" />
      </g>

      {/* footbridge */}
      <g>
        <path d="M318 648h30l6 100h-30Z" fill="#10240f" opacity="0.2" />
        <rect x="312" y="640" width="36" height="106" rx="3" fill="#b98a58" />
        <path d={Array.from({ length: 10 }, (_, i) => `M312 ${650 + i * 10}h36`).join("")} stroke="#8c6238" strokeWidth="2" />
        <path d="M312 640v106M348 640v106" stroke="#5b3d22" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 1 entrance gate */}
      <g>
        <ellipse cx="146" cy="112" rx="58" ry="8" fill="#10240f" opacity="0.22" />
        <rect x="86" y="62" width="16" height="48" rx="3" fill="#8e1223" />
        <rect x="168" y="62" width="16" height="48" rx="3" fill="#8e1223" />
        <path d="M80 66c20-34 90-34 110 0l-12 6c-18-20-68-20-86 0Z" fill="#b4182d" />
        <path d="M96 56c22-18 56-18 78 0" fill="none" stroke="#f5c400" strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M135 24l9 12-9 12-9-12Z" fill="#f5c400" stroke="#8e1223" strokeWidth="2" />
      </g>

      {/* 7 info and first aid */}
      <Tent x={206} y={108} w={64} d={46} roof="#f5f6fa" shade="#cfd2de" stripes={false} />
      <path d="M238 133v18M229 142h18" stroke="#b4182d" strokeWidth="6" />

      {/* toilets and drinking water */}
      <g>
        <rect x="84" y="318" width="76" height="40" rx="4" fill="#10240f" opacity="0.2" transform="translate(7 7)" />
        {[84, 110, 136].map((x) => (
          <g key={x}>
            <rect x={x} y="314" width="24" height="42" rx="2" fill="#3f6fb5" />
            <rect x={x + 3} y="330" width="18" height="26" rx="1" fill="#2d5590" />
            <rect x={x} y="308" width="24" height="9" rx="2" fill="#9cc0f0" />
          </g>
        ))}
        <text x="122" y="327" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
          WC
        </text>
        <circle cx="184" cy="344" r="12" fill="#fff" stroke="#2f64b5" strokeWidth="3" />
        <path d="M184 336c4 6 7 8 7 11a7 7 0 0 1-14 0c0-3 3-5 7-11Z" fill="#2f64b5" />
      </g>

      {/* 2 Jalan Makan: two rows of food marquees */}
      {Array.from({ length: 6 }, (_, i) => (
        <Tent
          key={`top-${i}`}
          x={168 + i * 58}
          y={186}
          w={50}
          d={40}
          roof={i % 2 ? "#f5c400" : "#d1303f"}
          shade={i % 2 ? "#c99f00" : "#9c1c2b"}
        />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <Tent
          key={`bottom-${i}`}
          x={190 + i * 58}
          y={286}
          w={50}
          d={40}
          roof={i % 2 ? "#d1303f" : "#f5c400"}
          shade={i % 2 ? "#9c1c2b" : "#c99f00"}
        />
      ))}
      {/* satay smoke */}
      <g fill="#fff" opacity="0.6">
        <circle cx="318" cy="182" r="8" />
        <circle cx="328" cy="170" r="11" />
        <circle cx="343" cy="160" r="8" />
        <circle cx="492" cy="184" r="7" />
        <circle cx="502" cy="172" r="10" />
      </g>

      {/* picnic tables beside the food street */}
      <g>
        {[
          [262, 372],
          [318, 386],
          [376, 368],
          [432, 388],
          [486, 362],
          [298, 428],
        ].map(([x, y], i) => (
          <g key={x}>
            <ellipse cx={x + 5} cy={y + 7} rx="20" ry="11" fill="#10240f" opacity="0.2" />
            <rect x={x - 17} y={y - 8} width="34" height="16" rx="3" fill="#b98a58" stroke="#7d5730" strokeWidth="1.5" />
            <path d={`M${x - 17} ${y - 13}h34M${x - 17} ${y + 13}h34`} stroke="#8c6238" strokeWidth="4" />
            {i % 3 !== 2 ? <Person x={x - 8} y={y - 10} c={i} /> : null}
            {i % 2 ? <Person x={x + 9} y={y + 12} c={i + 3} /> : null}
          </g>
        ))}
      </g>

      {/* 4 Kampung Kids: fenced lawn, mats, gazebos and kites */}
      <g>
        <rect x="560" y="108" width="236" height="132" rx="18" fill="#a9d184" stroke="#b98a58" strokeWidth="4" strokeDasharray="3 7" />
        {[
          [584, 188, "#f5c400", -8],
          [640, 200, "#e0662f", 6],
          [734, 196, "#2f64b5", -4],
        ].map(([x, y, fill, a]) => (
          <g key={x} transform={`rotate(${a} ${x} ${y})`}>
            <rect x={x as number} y={y as number} width="40" height="26" rx="2" fill={fill as string} />
            <path d={`M${(x as number) + 13} ${y}v26M${(x as number) + 27} ${y}v26M${x} ${(y as number) + 13}h40`} stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
          </g>
        ))}
        <Tent x={590} y={122} w={54} d={36} roof="#2f8f6b" shade="#216b50" />
        <Tent x={708} y={120} w={54} d={36} roof="#e0662f" shade="#b34c1c" />
        {[
          [600, 206],
          [660, 214],
          [754, 212],
          [686, 190],
          [668, 168],
          [728, 178],
        ].map(([x, y], i) => (
          <Person key={x} x={x} y={y} c={i + 1} />
        ))}
        {[
          [686, 118, "#b4182d", 660, 214],
          [776, 108, "#f5c400", 728, 178],
          [572, 100, "#2f64b5", 600, 206],
        ].map(([x, y, fill, px, py]) => (
          <g key={x}>
            <path d={`M${x} ${(y as number) + 14}Q${((x as number) + (px as number)) / 2 + 14} ${((y as number) + (py as number)) / 2} ${px} ${py}`} fill="none" stroke="#fff" strokeWidth="1.2" />
            <path d={`M${x} ${(y as number) - 18}l15 18-15 18-15-18Z`} fill={fill as string} stroke="#fff" strokeWidth="2" />
          </g>
        ))}
      </g>

      {/* 3 Pentas Utama: stage, screen, speakers and crowd */}
      <g>
        <path d="M896 126h238v116H896Z" fill="#10240f" opacity="0.25" transform="translate(14 14)" />
        <rect x="882" y="206" width="248" height="42" rx="3" fill="#2a2d45" />
        <path d="M890 214v28M914 214v28M1098 214v28M1122 214v28" stroke="#5b5f80" strokeWidth="2" />
        <rect x="890" y="150" width="232" height="60" fill="#a9825c" />
        <path d={Array.from({ length: 11 }, (_, i) => `M${910 + i * 20} 150v60`).join("")} stroke="#8c6741" strokeWidth="1.5" />
        <rect x="940" y="138" width="132" height="46" rx="3" fill="#0b1033" stroke="#cfd2de" strokeWidth="3" />
        <path d="M1006 144l16 14-16 14-16-14Z" fill="#f5c400" />
        <path d="M952 172c14-20 26-20 36-8M1060 172c-14-20-26-20-36-8" stroke="#d1303f" strokeWidth="4" fill="none" />
        {/* truss roof */}
        <path d="M886 118h240l10 18H876Z" fill="#f5f6fa" />
        <path d="M876 136h260v10H876Z" fill="#9aa0b8" />
        <path d={Array.from({ length: 13 }, (_, i) => `M${878 + i * 20} 146l10-10 10 10`).join("")} stroke="#5b5f80" strokeWidth="1.5" fill="none" />
        <path d="M884 146v62M1128 146v62" stroke="#9aa0b8" strokeWidth="6" />
        {[912, 950, 1062, 1100].map((x, i) => (
          <circle key={x} cx={x} cy="147" r="5" fill={i % 2 ? "#f5c400" : "#e0435a"} />
        ))}
        {/* performers */}
        <Person x={978} y={202} c={2} />
        <Person x={1006} y={196} c={0} />
        <Person x={1034} y={202} c={2} />
        {/* speaker stacks */}
        {[856, 1138].map((x) => (
          <g key={x}>
            <rect x={x} y="168" width="22" height="64" rx="3" fill="#1d1f2e" />
            <circle cx={x + 11} cy="184" r="6" fill="#4a4e68" />
            <circle cx={x + 11} cy="212" r="8" fill="#4a4e68" />
          </g>
        ))}
        {/* barrier, crowd and sound desk */}
        <path d="M868 264h274" stroke="#7c8098" strokeWidth="6" strokeDasharray="14 4" />
        {crowd.map((p, i) => (
          <Person key={i} x={p.x} y={p.y} c={p.c} />
        ))}
        <Tent x={974} y={452} w={62} d={34} roof="#4a4e68" shade="#33364c" stripes={false} />
      </g>

      {/* 5 Rantau Talks: big marquee with seating in front */}
      <g>
        <Tent x={84} y={412} w={156} d={84} roof="#f5f6fa" shade="#c6cadb" />
        <path d="M162 412v-14" stroke="#5b4636" strokeWidth="3" />
        <path d="M162 398l20 6-20 6Z" fill="#b4182d" />
        {Array.from({ length: 4 }, (_, row) =>
          Array.from({ length: 8 }, (_, col) => {
            const x = 103 + col * 17 + (col > 3 ? 12 : 0);
            const y = 524 + row * 17;
            return (
              <g key={`${row}-${col}`}>
                <rect x={x - 6} y={y - 2} width="12" height="9" rx="2" fill="#4a4e68" />
                {(row * 3 + col * 5) % 7 > 2 ? <Person x={x} y={y - 1} c={row + col} /> : null}
              </g>
            );
          }),
        )}
      </g>

      {/* 6 Pasar Malam: night market stalls under string lights */}
      <g>
        {Array.from({ length: 10 }, (_, i) => (
          <Tent
            key={i}
            x={548 + i * 58}
            y={556}
            w={50}
            d={40}
            roof={["#d1303f", "#f5c400", "#2f64b5"][i % 3]}
            shade={["#9c1c2b", "#c99f00", "#21498a"][i % 3]}
          />
        ))}
        <Lights points={[[542, 498], [658, 494], [774, 498], [890, 494], [1006, 498], [1126, 494]]} />
      </g>

      {/* people and trees */}
      {walkers.map((p, i) => (
        <Person key={i} x={p.x} y={p.y} c={p.c} />
      ))}
      {trees.map((t, i) => (
        <Tree key={i} x={t.x} y={t.y} s={t.s} c={t.c} />
      ))}

      {/* compass and scale */}
      <g transform="translate(1160 766)">
        <circle r="24" fill="#fff" stroke="#0b1033" strokeWidth="2" />
        <path d="M0-18 7 4 0 0-7 4Z" fill="#b4182d" />
        <text y="19" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0b1033">
          N
        </text>
      </g>
      <g transform="translate(180 776)">
        <rect x="-12" y="-22" width="124" height="32" rx="8" fill="#fff" opacity="0.92" />
        <path d="M0-4v8M0 0h100M50-3v6M100-4v8" stroke="#0b1033" strokeWidth="2.5" />
        <text x="50" y="-8" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b1033">
          about 50 m
        </text>
      </g>

      {/* zone names */}
      <Plate x={268} y={66} n={1} text="Entrance" />
      <Plate x={340} y={264} n={2} text="Jalan Makan" />
      <Plate x={1006} y={106} n={3} text="Pentas Utama" />
      <Plate x={678} y={256} n={4} text="Kampung Kids" />
      <Plate x={162} y={602} n={5} text="Rantau Talks" />
      <Plate x={850} y={642} n={6} text="Pasar Malam" />
      <Plate x={402} y={136} n={7} text="Info & first aid" />
    </svg>
  );
}

/** Map + legend as shown on the page (the drawing is a static image, so it costs no JavaScript). */
export function FestivalMap() {
  return (
    <figure className="m-0">
      <p className="mb-3 text-sm text-haze md:hidden">Swipe sideways to explore the map.</p>
      <div
        role="region"
        aria-label="Festival site map, scrollable"
        tabIndex={0}
        className="overflow-x-auto rounded-[1.75rem] ring-1 ring-white/10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG needs no image optimisation */}
        <img
          src="/art/map.svg"
          alt="Illustrated site plan of Riverside Fields (fictional venue): the entrance on the road at the top left, the Jalan Makan food street beside it, Kampung Kids in the top middle, the main stage and its crowd on the right, the Rantau Talks tent on the left, and the Pasar Malam stalls along the river."
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full min-w-[46rem] md:min-w-0"
        />
      </div>
      <figcaption className="mt-5">
        <ol className="grid gap-x-6 gap-y-3 text-sm text-haze sm:grid-cols-2 lg:grid-cols-4">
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
