import { HandHeart, MapPin } from "lucide-react";
import { site } from "@/lib/content";
import { Hibiscus } from "../art/Ornaments";
import { SectionHeading } from "../SectionHeading";

/** The Jalur Gemilang as a faint backdrop (drawn by scripts/make-flag.mjs). */
function Flag({ className }: { className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static SVG needs no image optimisation
    <img
      src="/art/flag-my.svg"
      alt=""
      width={1120}
      height={672}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none absolute h-auto select-none ${className}`}
    />
  );
}

export function About() {
  const a = site.about;
  const associations = a.key_facts.find((f) => /association/i.test(f.label))?.value ?? "42";

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 lg:py-32">
      <Flag className="top-10 -right-24 hidden w-[52rem] max-w-none rotate-3 opacity-[0.07] lg:block" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="about-title" eyebrow="01 · About" title="What is Rantau UK?" />
          <figure className="reveal relative mt-10 overflow-hidden rounded-[1.75rem] bg-sand">
            <Flag className="top-1/2 -left-[4%] w-[135%] min-w-[36rem] max-w-none -translate-y-1/2 -rotate-6 opacity-[0.13]" />
            <div className="relative p-8 sm:p-10">
              <Hibiscus className="absolute -top-5 -right-5 size-24 sm:size-28" />
              <p lang="ms" className="font-display text-5xl font-semibold tracking-tight">
                me·ran·tau
              </p>
              <p className="mt-2 text-sm font-semibold text-muted">
                <span className="italic">verb</span> · Malay
              </p>
              <blockquote className="mt-6 text-lg leading-relaxed">{a.name_meaning}</blockquote>
            </div>
          </figure>
        </div>

        <div className="lg:col-span-7 lg:pt-28">
          <p className="font-display text-2xl leading-snug font-medium sm:text-[2rem]">{a.summary}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted">{a.description}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
              <MapPin className="mt-0.5 size-5 flex-none text-hibiscus" aria-hidden="true" />
              <span>
                <strong className="block">Based in London</strong>
                <span className="text-sm text-muted">with chapters across the UK</span>
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
              <HandHeart className="mt-0.5 size-5 flex-none text-hibiscus" aria-hidden="true" />
              <span>
                <strong className="block">100% volunteer-run</strong>
                <span className="text-sm text-muted">open to everyone with a connection to Malaysia</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* chapters on the map */}
      <div id="chapters" className="anchor container-x mt-20">
        <div className="night reveal relative overflow-hidden rounded-[2rem] bg-navy p-6 text-mist sm:p-12">
          <div className="songket-tile absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow">One network, seven stops</p>
              <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Our regional chapters</h3>
              <p className="mt-4 text-haze">
                {associations} affiliated associations, from campus societies to regional groups, linked from Aberdeen
                to Plymouth.
              </p>
              <ol className="mt-8 grid gap-2.5">
                {a.chapters.map((chapter, i) => (
                  <li key={chapter} className="flex items-center gap-4 rounded-2xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10">
                    <span
                      className={`grid size-8 flex-none place-items-center rounded-full border-2 border-sun text-sm font-extrabold ${
                        i === 0 ? "bg-sun text-navy" : "text-mist"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="font-semibold leading-snug">{chapter}</span>
                    {i === 0 ? <span className="ml-auto text-xs font-bold tracking-widest text-sun uppercase">HQ</span> : null}
                  </li>
                ))}
              </ol>
            </div>
            <figure className="m-0 lg:col-span-7">
              {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG needs no image optimisation */}
              <img
                src="/art/uk.svg"
                alt="Map of the United Kingdom showing the seven chapters, numbered as in the list, each linked to the headquarters in London: Birmingham, Manchester, Leeds, Glasgow, Cardiff and Bristol."
                width={640}
                height={950}
                loading="lazy"
                decoding="async"
                className="mx-auto block h-auto w-full max-w-[34rem] rounded-[1.5rem] ring-1 ring-white/15"
              />
              <figcaption className="mt-3 text-center text-xs text-haze">
                City pins are illustrative. Borders from Natural Earth.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
