import { HeartHandshake, Network, Sprout } from "lucide-react";
import { site } from "@/lib/content";
import { Hibiscus, KiteIcon } from "../art/Ornaments";
import { Photo, type IconType } from "../Photo";
import { SectionHeading } from "../SectionHeading";

const icons: Record<string, IconType> = {
  Connect: Network,
  Support: HeartHandshake,
  Celebrate: KiteIcon,
  "Give back": Sprout,
};

export function Vision() {
  const v = site.vision_mission;

  return (
    <section id="vision" aria-labelledby="vision-title" className="cv relative overflow-hidden pb-24 lg:pb-32 [contain-intrinsic-size:auto_2200px]">
      {/* vision and mission over the wau-maker wallpaper */}
      <div data-night className="night relative isolate bg-night text-mist">
        <div className="relative h-[20rem] sm:h-[28rem] lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[56%]">
          <Photo
            name="wall-vision"
            quality={85}
            alt="A craftsman in a headscarf holding a large hand-painted wau kite, with more kites on the woven wall behind"
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-[16%_30%]"
            fallback={null}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_78%,var(--color-night)_100%)] lg:bg-[linear-gradient(90deg,transparent_74%,var(--color-night)_100%)]"
          />
          <p className="absolute bottom-3 left-4 rounded-full bg-night/80 px-3 py-1 text-xs text-haze">Photo: Rasindra Prakarsa</p>
        </div>

        <div className="container-x relative py-16 lg:py-28">
          <div className="lg:ml-auto lg:w-1/2">
            <SectionHeading id="vision-title" eyebrow="03 · Vision & mission" title="Why we do what we do" />

            <figure className="reveal relative mt-10 overflow-hidden rounded-[1.75rem] bg-white p-8 text-navy sm:p-10">
              <div className="songket-band-light absolute inset-x-0 top-0" aria-hidden="true" />
              <figcaption className="mt-4 text-xs font-extrabold tracking-[0.18em] text-hibiscus uppercase">Our vision</figcaption>
              <blockquote className="mt-4 font-display text-2xl leading-snug font-medium italic sm:text-[2rem]">{v.vision}</blockquote>
            </figure>
            <figure className="reveal relative mt-5 overflow-hidden rounded-[1.75rem] bg-ink/90 p-8 ring-1 ring-white/10 sm:p-10">
              <div className="songket-band absolute inset-x-0 top-0" aria-hidden="true" />
              <figcaption className="mt-4 text-xs font-extrabold tracking-[0.18em] text-sun uppercase">Our mission</figcaption>
              <blockquote className="mt-4 font-display text-2xl leading-snug font-medium sm:text-[2rem]">{v.mission}</blockquote>
            </figure>
          </div>
        </div>
      </div>

      <div id="commitments" className="anchor container-x relative">
        <Hibiscus className="pointer-events-none absolute top-24 -left-16 hidden size-56 opacity-[0.12] lg:block" />
        <Hibiscus className="pointer-events-none absolute -right-10 bottom-40 hidden size-44 opacity-[0.12] lg:block" />
        <h3 className="mt-24 text-center text-3xl font-semibold sm:text-4xl">Four commitments</h3>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {v.commitments.map((c, i) => {
            const Icon = icons[c.title] ?? Sprout;
            return (
              <li key={c.title} data-n={`0${i + 1}`} className="reveal card card-number group relative flex flex-col p-7">
                <span className="grid size-14 place-items-center rounded-2xl bg-sun text-navy transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="size-7" strokeWidth={1.8} />
                </span>
                <h4 className="mt-6 font-display text-2xl font-semibold">{c.title}</h4>
                <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-24 text-center text-3xl font-semibold sm:text-4xl">Our values</h3>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {v.values.map((value, i) => (
            <li
              key={value.name}
              className={`reveal relative overflow-hidden rounded-[1.75rem] p-8 ${
                i === 1 ? "bg-hibiscus text-mist" : "night bg-navy text-mist"
              }`}
            >
              <div className="songket-tile absolute inset-0" aria-hidden="true" />
              <p lang="ms" className="relative font-display text-4xl font-semibold text-sun">
                {value.name}
              </p>
              <p className="relative mt-3 text-lg leading-relaxed">{value.meaning}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
