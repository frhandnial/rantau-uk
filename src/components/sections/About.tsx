import { HandHeart, MapPin } from "lucide-react";
import { site } from "@/lib/content";
import { Hibiscus } from "../art/Ornaments";
import { SectionHeading } from "../SectionHeading";

export function About() {
  const a = site.about;
  const associations = a.key_facts.find((f) => /association/i.test(f.label))?.value ?? "42";

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="about-title" eyebrow="01 · About" title="What is Rantau UK?" />
          <figure className="reveal relative mt-10 overflow-hidden rounded-[1.75rem] bg-sand p-8 sm:p-10">
            <Hibiscus className="absolute -top-8 -right-8 size-36 opacity-90" />
            <p lang="ms" className="font-display text-5xl font-semibold tracking-tight">
              me·ran·tau
            </p>
            <p className="mt-2 text-sm font-semibold text-muted">
              <span className="italic">verb</span> · Malay
            </p>
            <blockquote className="mt-6 text-lg leading-relaxed">{a.name_meaning}</blockquote>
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

      {/* chapters drawn as a rail line */}
      <div className="container-x mt-20">
        <div className="night reveal relative overflow-hidden rounded-[2rem] bg-navy p-8 text-mist sm:p-12">
          <div className="songket-tile absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">One network, seven stops</p>
              <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Our regional chapters</h3>
            </div>
            <p className="max-w-sm text-haze">
              {associations} affiliated associations, from campus societies to regional groups, linked from Aberdeen to
              Plymouth.
            </p>
          </div>
          <ol className="relative mt-12 grid gap-7 lg:grid-cols-7 lg:gap-4">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-[11px] w-1 rounded bg-sun lg:top-[10px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-1 lg:w-auto" />
            {a.chapters.map((chapter, i) => (
              <li key={chapter} className="relative flex items-center gap-4 lg:flex-col lg:items-start lg:gap-4">
                <span
                  aria-hidden="true"
                  className={`relative z-10 size-6 flex-none rounded-full border-4 border-sun ${i === 0 ? "bg-sun ring-4 ring-sun/30" : "bg-navy"}`}
                />
                <span className="font-semibold leading-snug">
                  {chapter}
                  {i === 0 ? <span className="mt-1 block text-xs font-bold tracking-widest text-sun uppercase">HQ</span> : null}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
