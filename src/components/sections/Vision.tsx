import { HeartHandshake, Network, Sprout } from "lucide-react";
import { site } from "@/lib/content";
import { Hibiscus, KiteIcon } from "../art/Ornaments";
import type { IconType } from "../Photo";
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
    <section id="vision" aria-labelledby="vision-title" className="cv relative overflow-hidden py-24 lg:py-32 [contain-intrinsic-size:auto_2000px]">
      <Hibiscus className="pointer-events-none absolute top-24 -left-16 hidden size-56 opacity-[0.12] lg:block" />
      <Hibiscus className="pointer-events-none absolute -right-10 bottom-40 hidden size-44 opacity-[0.12] lg:block" />
      <div className="container-x relative">
        <SectionHeading id="vision-title" eyebrow="03 · Vision & mission" title="Why we do what we do" align="center" />

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-2">
          <figure className="reveal card relative overflow-hidden p-8 sm:p-10">
            <div className="songket-band-light absolute inset-x-0 top-0" aria-hidden="true" />
            <figcaption className="mt-4 text-xs font-extrabold tracking-[0.18em] text-hibiscus uppercase">Our vision</figcaption>
            <blockquote className="mt-4 font-display text-3xl leading-snug font-medium italic sm:text-[2.2rem]">{v.vision}</blockquote>
          </figure>
          <figure className="night reveal relative overflow-hidden rounded-[1.75rem] bg-navy p-8 text-mist sm:p-10">
            <div className="songket-band absolute inset-x-0 top-0" aria-hidden="true" />
            <figcaption className="mt-4 text-xs font-extrabold tracking-[0.18em] text-sun uppercase">Our mission</figcaption>
            <blockquote className="mt-4 font-display text-3xl leading-snug font-medium sm:text-[2.2rem]">{v.mission}</blockquote>
          </figure>
        </div>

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
