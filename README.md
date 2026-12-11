# Rantau UK — WEB '26 hackathon site

> **Demo content — fictional organisation.** Rantau UK, its people, history, figures, venues and contact
> details were invented for the WEB '26 hackathon.

A one-page site for the brief in `content.json` (copied to `src/content/content.json`). All text on the
page comes from that file. The design idea is **day to night**: the page starts as a warm, sunny
village and turns into a night market (pasar malam) at Festival Rantau.

**Welcome screen:** on the first visit the Rantau UK kite draws itself; click or tap it to fly in
(`src/components/Intro.tsx`). It shows once per visit, is skipped for reduced motion and for links into
the page, and can be replayed by adding `?intro` to the address.

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every page is prerendered at build
time; only the interactive parts load JavaScript (menu, countdown, programme tabs, ticket picker, quote
cards and the demo form).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
npm start          # serve the production build
```

## Pictures

Drop PNG or JPG files into the `images` folder next to this project (`Webdev Comp/images/`) using the
names in [IMAGES.md](IMAGES.md). `npm run dev` and `npm run build` copy them into `public/images`
automatically, shrinking large photos to web size. Commit `public/images` so Vercel gets them.
Any picture that is missing gets a designed fallback (illustration, songket tile or initials badge),
so the site always looks finished.

The big drawings (hero scene, string lights, sunset silhouette, festival site plan, UK chapters map) live in
`src/components/art` and are exported to static files in `public/art` with `npm run art`.

The UK coastline comes from [Natural Earth](https://www.naturalearthdata.com/) (public domain);
`scripts/make-uk-shapes.mjs` turns it into `src/content/uk-shapes.json`.

**Logo:** the header, footer and sharing card use the badge (`public/art/logo-badge.svg`), the tab icon is a simpler
round version (`src/app/icon.svg`) and the welcome screen uses the carved kite (`public/art/logo-heritage.svg`).
Both art files are made by `..\logos\source\export_site.py`.

**Before submitting:** check the licence of every photo. The brief allows your own, AI-generated or
royalty-free pictures only.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js; no
   settings or environment variables are needed (`vercel.json` adds security headers).
3. Click **Deploy**. Every push to the main branch redeploys the site.

## Rules from the brief this site follows

- Visible "Demo content — fictional organisation" label (top strip on every screen + footer).
- No backend: Join / Volunteer / Apply for a stall / tickets open demo forms that store and send nothing.
- Social links point to `#`; contact details are the sample ones from the brief.
- Riverside Fields is shown as an illustrated map, not a real map.
- Own logo (a wau bulan kite built from songket diamonds); no real BPN UK name or logo, no crests.
- All dates and times are UK time (Europe/London).
