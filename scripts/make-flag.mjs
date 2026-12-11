// Draws the Jalur Gemilang as a gently waving flag: node scripts/make-flag.mjs -> public/art/flag-my.svg
// 14 red/white stripes, a blue canton 8 stripes deep, a crescent and a 14-point star (2:1 flag).
import { writeFileSync } from "node:fs";

const S = 40; // pixels per stripe
const W = 28;
const PAD = 1.4;

const wave = ([x, y]) => {
  const dy = 0.75 * Math.sin((x / W) * Math.PI * 2.6) * (0.35 + 0.65 * (x / W));
  return [(x * S).toFixed(1), ((y + PAD + dy) * S).toFixed(1)];
};
const path = (points) => `M${points.map((p) => wave(p).join(" ")).join("L")}Z`;

/** A rectangle with enough points along its long edges to follow the wave. */
const band = (x0, x1, y0, y1) => {
  const n = Math.round((x1 - x0) * 2);
  const xs = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n);
  return path([...xs.map((x) => [x, y0]), ...xs.reverse().map((x) => [x, y1])]);
};

const stripes = Array.from({ length: 7 }, (_, i) => band(0, W, i * 2, i * 2 + 1)).join("");

// crescent: the outer circle's left arc, then back along the inner circle
const outer = { x: 5.35, r: 3.1 };
const inner = { x: 6.15, r: 2.7 };
const tipX = (outer.r ** 2 - inner.r ** 2 - outer.x ** 2 + inner.x ** 2) / (2 * (inner.x - outer.x));
const arc = (c) => {
  const a = Math.acos((tipX - c.x) / c.r);
  return Array.from({ length: 49 }, (_, i) => {
    const t = a + ((2 * Math.PI - 2 * a) * i) / 48;
    return [c.x + c.r * Math.cos(t), 4 + c.r * Math.sin(t)];
  });
};
const crescent = path([...arc(outer), ...arc(inner).reverse()]);

const star = path(
  Array.from({ length: 28 }, (_, i) => {
    const r = i % 2 ? 1.25 : 2.3;
    const t = Math.PI + (i * Math.PI) / 14;
    return [8.9 + r * Math.cos(t), 4 + r * Math.sin(t)];
  }),
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W * S} ${(14 + PAD * 2) * S}"><path fill="#fff" d="${band(0, W, 0, 14)}"/><path fill="#c00" d="${stripes}"/><path fill="#006" d="${band(0, 14, 0, 8)}"/><path fill="#fc0" d="${crescent}${star}"/></svg>\n`;
writeFileSync(new URL("../public/art/flag-my.svg", import.meta.url), svg);
console.log(`public/art/flag-my.svg ${svg.length} bytes`);
