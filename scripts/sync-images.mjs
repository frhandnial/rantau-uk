// Copies the pictures you drop into "Webdev Comp\images" into public/images,
// shrinking big PNG photos to web-sized JPEGs, then writes src/content/images.json
// so the site knows which pictures exist. Any picture that is missing gets a
// designed fallback instead. Runs automatically before `npm run dev` and `npm run build`.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const inbox = path.resolve(root, "..", "images");
const outDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "src", "content", "images.json");
const PICTURE = /\.(png|jpe?g|webp|avif)$/i;
const MAX_WIDTH = 2560;

fs.mkdirSync(outDir, { recursive: true });

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  sharp = null;
}

if (fs.existsSync(inbox)) {
  for (const file of fs.readdirSync(inbox)) {
    if (!PICTURE.test(file)) continue;
    const name = path.parse(file).name.trim().toLowerCase().replace(/\s+/g, "-");
    const source = path.join(inbox, file);
    const sourceTime = fs.statSync(source).mtimeMs;

    // Remove older copies of the same picture saved under another extension.
    for (const existing of fs.readdirSync(outDir)) {
      if (path.parse(existing).name === name && PICTURE.test(existing)) {
        const existingPath = path.join(outDir, existing);
        if (fs.statSync(existingPath).mtimeMs < sourceTime) fs.rmSync(existingPath);
      }
    }

    if (sharp) {
      const target = path.join(outDir, `${name}.jpg`);
      if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= sourceTime) continue;
      await sharp(source)
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .flatten({ background: "#fbf7ef" })
        .jpeg({ quality: 86, mozjpeg: true })
        .toFile(target);
      console.log(`images: ${file} -> public/images/${name}.jpg`);
    } else {
      const target = path.join(outDir, `${name}${path.extname(file).toLowerCase()}`);
      if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= sourceTime) continue;
      fs.copyFileSync(source, target);
      console.log(`images: ${file} -> public/images/${path.basename(target)}`);
    }
  }
}

const manifest = {};
for (const file of fs.readdirSync(outDir).sort()) {
  if (!PICTURE.test(file)) continue;
  manifest[path.parse(file).name.toLowerCase()] = `/images/${file}`;
}
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`images: ${Object.keys(manifest).length} picture(s) available`);
