import shapes from "@/content/uk-shapes.json";

/*
 * Map of the UK with the seven regional chapters, joined to the London HQ.
 * The coastline is real (Natural Earth, public domain). Exported to
 * public/art/uk.svg by `npm run art`.
 */

// Same projection as scripts/make-uk-shapes.mjs.
const LON_MIN = -9.0;
const LON_MAX = 2.6;
const mercY = (lat: number) => (180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const SCALE = shapes.width / (LON_MAX - LON_MIN);
const TOP = mercY(59.5);
const at = (lat: number, lon: number) => ({
  x: Math.round((lon - LON_MIN) * SCALE * 10) / 10,
  y: Math.round((TOP - mercY(lat)) * SCALE * 10) / 10,
});

type Pin = { n: number; city: string; lat: number; lon: number; dx: number; dy: number; anchor: "start" | "middle" | "end" };

/** Numbered in the same order as the chapter list on the page. */
export const CHAPTER_PINS: Pin[] = [
  { n: 1, city: "London", lat: 51.507, lon: -0.128, dx: 4, dy: 44, anchor: "middle" },
  { n: 2, city: "Birmingham", lat: 52.486, lon: -1.89, dx: 24, dy: 7, anchor: "start" },
  { n: 3, city: "Manchester", lat: 53.481, lon: -2.242, dx: -24, dy: 7, anchor: "end" },
  { n: 4, city: "Leeds", lat: 53.8, lon: -1.549, dx: 22, dy: -4, anchor: "start" },
  { n: 5, city: "Glasgow", lat: 55.864, lon: -4.252, dx: -24, dy: -6, anchor: "end" },
  { n: 6, city: "Cardiff", lat: 51.481, lon: -3.179, dx: -24, dy: 2, anchor: "end" },
  { n: 7, city: "Bristol", lat: 51.454, lon: -2.588, dx: 6, dy: 42, anchor: "middle" },
];

/** Soft shading over the main uplands, to give the land some relief. */
const hills: [number, number, number, number, number][] = [
  // lat, lon, radius x, radius y, strength
  [57.25, -4.9, 62, 50, 0.55],
  [56.65, -4.3, 66, 36, 0.5],
  [57.05, -3.55, 40, 28, 0.5],
  [55.45, -3.4, 54, 22, 0.35],
  [54.5, -3.1, 24, 22, 0.5],
  [54.35, -2.15, 20, 52, 0.4],
  [53.4, -1.85, 14, 30, 0.35],
  [52.95, -3.85, 30, 34, 0.5],
  [52.1, -3.55, 24, 40, 0.38],
  [50.6, -3.95, 20, 15, 0.35],
];

const nations = [
  { id: "uk-sco", d: shapes.scotland, fill: "#b9d3a1" },
  { id: "uk-eng", d: shapes.england, fill: "#d3e0ae" },
  { id: "uk-wal", d: shapes.wales, fill: "#e8d9a4" },
  { id: "uk-ni", d: shapes.northernIreland, fill: "#c4dab8" },
];

export function UkDrawing() {
  const hq = at(CHAPTER_PINS[0].lat, CHAPTER_PINS[0].lon);
  const label = (lat: number, lon: number, text: string) => {
    const p = at(lat, lon);
    return (
      <text key={text} x={p.x} y={p.y} textAnchor="middle">
        {text}
      </text>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${shapes.width} ${shapes.height}`}
      width={shapes.width}
      height={shapes.height}
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif"
    >
      <defs>
        <linearGradient id="uk-sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a3566" />
          <stop offset="1" stopColor="#0f2149" />
        </linearGradient>
        <radialGradient id="uk-hill">
          <stop offset="0" stopColor="#8a6a3a" />
          <stop offset="0.55" stopColor="#9a8449" stopOpacity="0.6" />
          <stop offset="1" stopColor="#9a8449" stopOpacity="0" />
        </radialGradient>
        {/* each outline is stored once, then reused for the coast, shadow, fill and clip */}
        {nations.map((n) => (
          <path key={n.id} id={n.id} d={n.d} />
        ))}
        <g id="uk-coast">
          {nations.map((n) => (
            <use key={n.id} href={`#${n.id}`} />
          ))}
        </g>
        <clipPath id="uk-land">
          {nations.map((n) => (
            <use key={n.id} href={`#${n.id}`} />
          ))}
        </clipPath>
      </defs>

      <rect width={shapes.width} height={shapes.height} fill="url(#uk-sea)" />

      {/* graticule */}
      <g stroke="#fff" strokeOpacity="0.06" strokeWidth="1">
        {[-8, -6, -4, -2, 0, 2].map((lon) => (
          <line key={lon} x1={at(50, lon).x} x2={at(50, lon).x} y1="0" y2={shapes.height} />
        ))}
        {[50, 52, 54, 56, 58].map((lat) => (
          <line key={lat} y1={at(lat, 0).y} y2={at(lat, 0).y} x1="0" x2={shapes.width} />
        ))}
      </g>

      {/* shallow water around the coast */}
      <g fill="none" stroke="#6ea8e0" strokeLinejoin="round">
        <use href="#uk-coast" strokeWidth="22" strokeOpacity="0.1" />
        <use href="#uk-coast" strokeWidth="12" strokeOpacity="0.16" />
        <use href="#uk-coast" strokeWidth="5" strokeOpacity="0.3" />
      </g>

      {/* Ireland, France and the Isle of Man, for context */}
      <path d={shapes.neighbours} fill="#3a4a6b" stroke="#5d6f93" strokeWidth="1" strokeLinejoin="round" />

      {/* land shadow, then the four nations */}
      <use href="#uk-coast" fill="#050a1e" opacity="0.45" transform="translate(4 6)" />
      <g stroke="#fbf7ef" strokeWidth="1.1" strokeLinejoin="round">
        {nations.map((n) => (
          <use key={n.id} href={`#${n.id}`} fill={n.fill} />
        ))}
      </g>
      <g clipPath="url(#uk-land)">
        {hills.map(([lat, lon, rx, ry, opacity]) => {
          const p = at(lat, lon);
          return <ellipse key={`${lat}${lon}`} cx={p.x} cy={p.y} rx={rx} ry={ry} fill="url(#uk-hill)" opacity={opacity} />;
        })}
      </g>

      {/* nation and sea names */}
      <g fill="#33482c" fontSize="15" fontWeight="800" letterSpacing="4" opacity="0.75">
        {label(56.55, -4.1, "SCOTLAND")}
        {label(52.95, -0.75, "ENGLAND")}
        {label(52.4, -3.45, "WALES")}
        {label(54.62, -6.65, "N. IRELAND")}
      </g>
      <g fill="#8fb3e0" fontSize="16" fontStyle="italic" letterSpacing="1.5">
        {label(56.1, 0.55, "North Sea")}
        {label(53.95, -4.9, "Irish Sea")}
        {label(59.15, -6.4, "Atlantic Ocean")}
        {label(49.95, -1.3, "English Channel")}
        {label(53.1, -7.8, "IRELAND")}
      </g>

      {/* links from the London HQ to every chapter */}
      <g fill="none" stroke="#b4182d" strokeWidth="2.6" strokeDasharray="1 7" strokeLinecap="round">
        {CHAPTER_PINS.slice(1).map((pin) => {
          const p = at(pin.lat, pin.lon);
          const mx = (hq.x + p.x) / 2;
          const my = (hq.y + p.y) / 2;
          // bend each line sideways so they fan out instead of overlapping
          const cx = Math.round(mx - (p.y - hq.y) * 0.18);
          const cy = Math.round(my + (p.x - hq.x) * 0.18);
          return <path key={pin.n} d={`M${hq.x} ${hq.y}Q${cx} ${cy} ${p.x} ${p.y}`} />;
        })}
      </g>

      {/* two more places named in the text */}
      <g fontSize="16" fontWeight="600" fill="#1c2748">
        {[
          { name: "Aberdeen", lat: 57.149, lon: -2.094, dx: -10, anchor: "end" as const },
          { name: "Plymouth", lat: 50.375, lon: -4.143, dx: 10, anchor: "start" as const },
        ].map((c) => {
          const p = at(c.lat, c.lon);
          return (
            <g key={c.name}>
              <circle cx={p.x} cy={p.y} r="4.5" fill="#1c2748" stroke="#fbf7ef" strokeWidth="2" />
              <text x={p.x + c.dx} y={p.y + 5} textAnchor={c.anchor} stroke="#fbf7ef" strokeWidth="3.5" style={{ paintOrder: "stroke" }}>
                {c.name}
              </text>
            </g>
          );
        })}
      </g>

      {/* chapter pins */}
      {CHAPTER_PINS.map((pin) => {
        const p = at(pin.lat, pin.lon);
        const main = pin.n === 1;
        return (
          <g key={pin.n}>
            {main ? <circle cx={p.x} cy={p.y} r="25" fill="#f5c400" opacity="0.35" /> : null}
            <circle cx={p.x} cy={p.y + 3} r="16" fill="#050a1e" opacity="0.3" />
            <circle cx={p.x} cy={p.y} r="16" fill={main ? "#f5c400" : "#0b1033"} stroke={main ? "#0b1033" : "#f5c400"} strokeWidth="3" />
            <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill={main ? "#0b1033" : "#fff"}>
              {pin.n}
            </text>
            <text
              x={p.x + pin.dx}
              y={p.y + pin.dy}
              textAnchor={pin.anchor}
              fontSize="21"
              fontWeight="800"
              fill="#0b1033"
              stroke="#fbf7ef"
              strokeWidth="5"
              strokeLinejoin="round"
              style={{ paintOrder: "stroke" }}
            >
              {pin.city}
            </text>
          </g>
        );
      })}

      {/* Shetland inset */}
      <g>
        <rect
          x={shapes.inset.x}
          y={shapes.inset.y}
          width={shapes.inset.w}
          height={shapes.inset.h}
          rx="8"
          fill="none"
          stroke="#8fb3e0"
          strokeOpacity="0.6"
        />
        <path d={shapes.shetland} fill="#b9d3a1" stroke="#fbf7ef" strokeWidth="1" />
        <text x={shapes.inset.x + shapes.inset.w / 2} y={shapes.inset.y + shapes.inset.h + 18} textAnchor="middle" fontSize="13" fill="#b9d0f0">
          Shetland
        </text>
      </g>

      {/* north arrow and scale (about 84 units to 100 km) */}
      <g transform="translate(46 880)">
        <path d="M0-28 9 6 0 0-9 6Z" fill="#f5c400" />
        <text y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#f5f6fa">
          N
        </text>
      </g>
      <g transform="translate(84 900)" stroke="#f5f6fa" strokeWidth="2">
        <path d="M0-6v12M0 0h84M84-6v12" />
        <text x="42" y="-10" textAnchor="middle" fontSize="13" fill="#f5f6fa" stroke="none">
          100 km
        </text>
      </g>
    </svg>
  );
}
