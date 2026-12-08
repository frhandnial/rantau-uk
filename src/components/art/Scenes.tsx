import Image from "next/image";
import { Hibiscus } from "./Ornaments";
import { WauMark } from "./WauMark";

/*
 * The big drawings below are exported to static files in public/art by `npm run art`
 * and shown on the page as images, so they add nothing to the page's JavaScript.
 */

/** Hero art: British hills, a kampung house and wau kites in the sky (public/art/hero.svg). */
export function HeroDrawing() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde6bd" />
          <stop offset="0.55" stopColor="#fbf1dc" />
          <stop offset="1" stopColor="#fbf7ef" />
        </linearGradient>
        <radialGradient id="hero-sun">
          <stop offset="0" stopColor="#ffe38a" />
          <stop offset="0.5" stopColor="#f5c400" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f5c400" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hero-sky)" />
      <circle cx="1230" cy="320" r="300" fill="url(#hero-sun)" />
      <circle cx="1230" cy="320" r="118" fill="#f5c400" />

      {/* clouds */}
      <g fill="#fff" opacity="0.75">
        <ellipse cx="930" cy="250" rx="120" ry="26" />
        <ellipse cx="990" cy="232" rx="70" ry="28" />
        <ellipse cx="1440" cy="440" rx="110" ry="22" />
        <ellipse cx="1490" cy="424" rx="60" ry="24" />
      </g>

      {/* distant city */}
      <path
        fill="#eadcbf"
        d="M720 610V548h46v-34h26v34h34v-76h20l7-20 7 20h20v76h46v-44h56v44h30V470h14v-34h10v34h14v140h50v-62h64v62h42v-98l24-32 24 32v98h56v-44h50v44h70v-52h40v52h80v20H720Z"
      />

      {/* hills */}
      <path fill="#cfdcae" d="M560 650c200-90 420-40 620-82s300-26 420 0V900H560Z" />
      <path fill="#9cbd86" d="M640 728c220-74 420-28 640-64s260-4 320 16V900H640Z" />

      {/* kampung house */}
      <g transform="translate(1010 470) scale(1.15)">
        <g fill="#0b1033">
          <rect x="22" y="128" width="8" height="44" />
          <rect x="62" y="128" width="8" height="44" />
          <rect x="102" y="128" width="8" height="44" />
          <rect x="140" y="128" width="8" height="44" />
          <rect x="10" y="70" width="150" height="62" rx="2" />
        </g>
        <g fill="#f5c400">
          <rect x="30" y="86" width="24" height="30" rx="2" />
          <rect x="73" y="86" width="24" height="30" rx="2" />
          <rect x="116" y="86" width="24" height="30" rx="2" />
        </g>
        <path d="M42 86v30M85 86v30M128 86v30" stroke="#0b1033" strokeWidth="3" />
        <path d="M-10 76 85 6l95 70Z" fill="#8e1223" />
        <path d="M70-8 85 6l15-14" fill="none" stroke="#8e1223" strokeWidth="7" strokeLinecap="round" />
        <path d="M150 132l26 40M160 132l26 40M152 145h14M158 158h14" stroke="#0b1033" strokeWidth="4" strokeLinecap="round" />
      </g>

      <path fill="#6f9e67" d="M520 820c260-70 560-30 820-60s220 0 260 12V900H520Z" />

      {/* kites and their strings */}
      <g fill="none" stroke="#0b1033" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="3 7">
        <path d="M935 232c-20 140 60 260 10 470" />
        <path d="M1420 176c30 120-40 260 30 520" />
        <path d="M1148 104c-40 90 20 180-30 300" />
      </g>
      <g transform="rotate(-14 935 175)">
        <WauMark x={880} y={118} width={110} height={114} />
      </g>
      <g transform="rotate(12 1420 140)">
        <WauMark x={1382} y={100} width={78} height={81} />
      </g>
      <g transform="rotate(-6 1148 80)" opacity="0.9">
        <WauMark x={1122} y={54} width={52} height={54} />
      </g>

      {/* hibiscus in the foreground */}
      <g fill="#2f6b4f">
        <ellipse cx="1470" cy="800" rx="70" ry="22" transform="rotate(-24 1470 800)" />
        <ellipse cx="1340" cy="842" rx="56" ry="18" transform="rotate(18 1340 842)" />
      </g>
      <Hibiscus x={1400} y={680} width={150} height={150} />
      <Hibiscus x={1290} y={770} width={96} height={96} />
    </svg>
  );
}

/** Sunset band between the day half and the night half of the page. */
export function DuskBand() {
  return (
    <div
      aria-hidden="true"
      className="relative h-60 overflow-hidden sm:h-80"
      style={{
        background:
          "linear-gradient(180deg, var(--color-sand) 0%, #f7d9a8 20%, #f2a776 42%, #c8505a 64%, #4b1e4f 84%, var(--color-night) 100%)",
      }}
    >
      <div
        className="absolute bottom-2 left-1/2 size-48 -translate-x-1/2 rounded-full sm:size-64"
        style={{ background: "radial-gradient(circle, #ffe38a 0%, #f5c400 45%, rgb(245 196 0 / 0) 70%)" }}
      />
      <Image
        src="/art/dusk.svg"
        alt=""
        width={1440}
        height={140}
        unoptimized
        className="absolute inset-x-0 bottom-0 h-24 w-full object-cover object-bottom sm:h-32"
      />
    </div>
  );
}

/** Sunrise band after the festival, back into the day. */
export function DawnBand() {
  return (
    <div
      aria-hidden="true"
      className="h-40 sm:h-52"
      style={{
        background:
          "linear-gradient(180deg, var(--color-night) 0%, #2a1f55 28%, #8a4a7a 52%, #f2a776 76%, var(--color-cream) 100%)",
      }}
    />
  );
}

/** Festoon of glowing bulbs at the top of the festival (public/art/lights.svg). */
export function LightsDrawing() {
  const W = 1440;
  const top = 6;
  const dip = 62;
  const swags = 4;
  const seg = W / swags;
  const colours = ["#ffe9a8", "#f5c400", "#ff9a8b", "#ffe9a8", "#a8e6c8"];
  let d = `M0 ${top}`;
  const bulbs: { x: number; y: number }[] = [];

  for (let i = 0; i < swags; i++) {
    const x0 = i * seg;
    const x2 = (i + 1) * seg;
    const x1 = x0 + seg / 2;
    const y1 = top + dip * 2;
    d += ` Q${x1} ${y1} ${x2} ${top}`;
    for (const t of [0.1, 0.27, 0.43, 0.57, 0.73, 0.9]) {
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
      const y = (1 - t) ** 2 * top + 2 * (1 - t) * t * y1 + t * t * top;
      bulbs.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
    }
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1440" height="112" viewBox="0 0 1440 112">
      <style>
        {"@keyframes tw{0%,100%{opacity:.95}50%{opacity:.35}}.twinkle{animation:tw 3.4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.twinkle{animation:none}}"}
      </style>
      <defs>
        <radialGradient id="bulb-glow">
          <stop offset="0" stopColor="#ffe38a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe38a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={d} fill="none" stroke="#3b4170" strokeWidth="2" />
      {bulbs.map((b, i) => (
        <g key={i} className="twinkle" style={{ animationDelay: `${((i * 0.53) % 3.4).toFixed(2)}s` }}>
          <line x1={b.x} y1={b.y} x2={b.x} y2={b.y + 8} stroke="#3b4170" strokeWidth="2" />
          <circle cx={b.x} cy={b.y + 15} r="20" fill="url(#bulb-glow)" />
          <circle cx={b.x} cy={b.y + 15} r="6" fill={colours[i % colours.length]} />
        </g>
      ))}
    </svg>
  );
}

/** Sunset silhouette: tents, a kampung house and the stage (public/art/dusk.svg). */
export function DuskDrawing() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1440" height="140" viewBox="0 0 1440 140">
      <g fill="#080b26">
        <path d="M0 140V110c200-10 400 4 600-4s400-12 600 0 200-4 240-6v40Z" />
        {/* tents */}
        <path d="M150 112 196 56l46 56ZM228 112l34-42 34 42ZM1060 112l40-50 40 50ZM1130 112l30-38 30 38Z" />
        <path d="M196 56V40M1100 62V46" stroke="#080b26" strokeWidth="3" />
        <path d="M196 40l16 5-16 5ZM1100 46l16 5-16 5Z" />
        {/* kampung house */}
        <path d="M486 86 548 44l62 42Z" />
        <rect x="498" y="84" width="100" height="26" />
        <rect x="506" y="108" width="6" height="8" />
        <rect x="584" y="108" width="6" height="8" />
        {/* stage */}
        <rect x="820" y="80" width="150" height="34" />
        <path d="M810 82c40-34 130-34 170 0Z" />
        {/* trees */}
        <circle cx="380" cy="94" r="22" />
        <circle cx="420" cy="88" r="28" />
        <circle cx="700" cy="96" r="20" />
        <circle cx="1270" cy="90" r="26" />
        <circle cx="1316" cy="98" r="18" />
      </g>
      {/* lit windows */}
      <g fill="#f5c400">
        <rect x="512" y="90" width="12" height="12" />
        <rect x="542" y="90" width="12" height="12" />
        <rect x="572" y="90" width="12" height="12" />
        <rect x="845" y="92" width="100" height="5" opacity="0.8" />
      </g>
    </svg>
  );
}

/** The hero picture used when hero.png has not been added. */
export function HeroArt() {
  return (
    <Image
      src="/art/hero.svg"
      alt=""
      fill
      unoptimized
      loading="eager"
      sizes="100vw"
      className="object-cover object-[70%_50%]"
    />
  );
}

export function StringLights({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/art/lights.svg"
      alt=""
      width={1440}
      height={112}
      unoptimized
      className={`pointer-events-none w-full object-cover object-top ${className}`}
    />
  );
}
