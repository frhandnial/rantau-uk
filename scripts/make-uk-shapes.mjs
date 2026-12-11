// Turns Natural Earth borders (public domain, naturalearthdata.com) into the small SVG
// outlines used by the chapters map. Only needed if the map's size or detail changes:
//   download ne_10m_admin_0_map_subunits.geojson, then
//   node scripts/make-uk-shapes.mjs <path-to-that-file>
// Writes src/content/uk-shapes.json (committed, so the build never needs the big file).
import fs from "node:fs";
import path from "node:path";

const source = process.argv[2];
if (!source) {
  console.error("usage: node scripts/make-uk-shapes.mjs <ne_10m_admin_0_map_subunits.geojson>");
  process.exit(1);
}

const WIDTH = 640;
const HEIGHT = 950;
// Mercator window: mainland Britain and Northern Ireland (Shetland goes in an inset box).
const LON = [-9.0, 2.6];
const LAT_TOP = 59.5;

const mercY = (lat) => (180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const scale = WIDTH / (LON[1] - LON[0]);
const top = mercY(LAT_TOP);
const project = ([lon, lat]) => [(lon - LON[0]) * scale, (top - mercY(lat)) * scale];

/** Douglas-Peucker line simplification. */
function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy);
    let worst = 0;
    let index = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = points[i];
      const d = len === 0 ? Math.hypot(px - ax, py - ay) : Math.abs(dy * px - dx * py + bx * ay - by * ax) / len;
      if (d > worst) {
        worst = d;
        index = i;
      }
    }
    if (worst > tolerance) {
      keep[index] = 1;
      stack.push([a, index], [index, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

const area = (ring) =>
  Math.abs(ring.reduce((sum, [x, y], i) => sum + x * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * y, 0) / 2);

const rings = (geometry) =>
  geometry.type === "Polygon" ? [geometry.coordinates[0]] : geometry.coordinates.map((polygon) => polygon[0]);

function toPath(ringList, { tolerance = 0.55, minArea = 9, transform = project } = {}) {
  let d = "";
  for (const ring of ringList) {
    const points = ring.map(transform);
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    // skip shapes that fall completely outside the window
    if (Math.max(...xs) < 0 || Math.min(...xs) > WIDTH || Math.max(...ys) < 0 || Math.min(...ys) > HEIGHT) continue;
    if (area(points) < minArea) continue;
    const line = simplify(points, tolerance);
    if (line.length < 4) continue;
    d += `M${line.slice(0, -1).map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join("L")}Z`;
  }
  return d;
}

const features = JSON.parse(fs.readFileSync(source, "utf8")).features;
const bySubunit = (name) => {
  const feature = features.find((f) => f.properties.SUBUNIT === name);
  if (!feature) throw new Error(`missing ${name}`);
  return rings(feature.geometry);
};

const scotland = bySubunit("Scotland");
const isShetland = (ring) => ring.every(([, lat]) => lat > 59.75);

// Shetland, redrawn at the same scale inside an inset in the top-right corner.
const inset = { x: 528, y: 24, w: 92, h: 132 };
const shetland = scotland.filter(isShetland);
const shetlandPoints = shetland.flat().map(project);
const cx = (Math.min(...shetlandPoints.map((p) => p[0])) + Math.max(...shetlandPoints.map((p) => p[0]))) / 2;
const cy = (Math.min(...shetlandPoints.map((p) => p[1])) + Math.max(...shetlandPoints.map((p) => p[1]))) / 2;
const intoInset = (point) => {
  const [x, y] = project(point);
  return [x - cx + inset.x + inset.w / 2, y - cy + inset.y + inset.h / 2];
};

const shapes = {
  width: WIDTH,
  height: HEIGHT,
  inset,
  england: toPath(bySubunit("England")),
  scotland: toPath(scotland.filter((ring) => !isShetland(ring))),
  wales: toPath(bySubunit("Wales")),
  northernIreland: toPath(bySubunit("Northern Ireland")),
  shetland: toPath(shetland, { transform: intoInset, minArea: 4 }),
  neighbours: toPath([...bySubunit("Ireland"), ...bySubunit("France"), ...bySubunit("Isle of Man")]),
};

const out = path.join(process.cwd(), "src", "content", "uk-shapes.json");
fs.writeFileSync(out, `${JSON.stringify(shapes)}\n`);
console.log(`wrote ${out} (${(fs.statSync(out).size / 1024).toFixed(1)} KB)`);
