// Renders the big decorative drawings to static SVG files in public/art.
// Run after changing a drawing:  npm run art
import fs from "node:fs";
import path from "node:path";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MapDrawing } from "../src/components/art/FestivalMap";
import { DuskDrawing, HeroDrawing, LightsDrawing } from "../src/components/art/Scenes";
import { UkDrawing } from "../src/components/art/UkMap";

const outDir = path.join(process.cwd(), "public", "art");
fs.mkdirSync(outDir, { recursive: true });

const drawings: Record<string, ReactElement> = {
  hero: <HeroDrawing />,
  lights: <LightsDrawing />,
  dusk: <DuskDrawing />,
  map: <MapDrawing />,
  uk: <UkDrawing />,
};

for (const [name, element] of Object.entries(drawings)) {
  const svg = renderToStaticMarkup(element);
  fs.writeFileSync(path.join(outDir, `${name}.svg`), `${svg}\n`);
  console.log(`art: public/art/${name}.svg (${(svg.length / 1024).toFixed(1)} KB)`);
}
