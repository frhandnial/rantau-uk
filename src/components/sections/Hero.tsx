import { ArrowRight, Ticket } from "lucide-react";
import { site } from "@/lib/content";
import { Photo } from "../Photo";
import { HeroArt } from "../art/Scenes";

export function Hero() {
  const a = site.about;
  const [first, second] = a.tagline.split(/,\s*/);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate">
      <div className="relative flex flex-col lg:h-[calc(100svh-5.75rem)] lg:min-h-[42rem] lg:max-h-[58rem]">
        {/* wallpaper: below the text on phones, the right-hand side behind it on desktop */}
        <div className="relative order-2 h-[21rem] overflow-hidden sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[42%] lg:order-none lg:h-auto">
          <Photo
            name="hero"
            preload
            sizes="(min-width: 1024px) 60vw, 100vw"
            quality={85}
            alt="A circle of Malaysians in the traditional dress of many communities, smiling down at the camera under a blue sky"
            className="object-[50%_45%]"
            fallback={<HeroArt />}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-cream)_0%,rgb(251_247_239/0.45)_8%,rgb(251_247_239/0)_20%)] lg:block"
          />
        </div>

        <div className="container-x relative z-10 flex flex-1 items-center pt-12 pb-12 lg:pb-28">
          <div className="max-w-[36rem]">
            <p className="eyebrow">
              {a.full_name} · since {a.founded}
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-[3.1rem] leading-[1] font-semibold tracking-tight sm:text-7xl xl:text-[5.4rem]"
            >
              {first},
              <br />
              <em className="font-medium text-hibiscus">{second}</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted sm:text-xl">{a.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={a.hero_cta_primary.href} className="btn btn-sun">
                <Ticket aria-hidden="true" />
                {a.hero_cta_primary.label}
              </a>
              <a href={a.hero_cta_secondary.href} className="btn btn-ghost text-navy">
                {a.hero_cta_secondary.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <p className="mt-8 text-sm text-muted">
              <span lang="ms" className="italic">
                {a.full_name_malay}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* key facts */}
      <div className="container-x relative z-20 lg:-mt-20">
        <dl className="card grid grid-cols-2 gap-px overflow-hidden bg-navy/10 sm:grid-cols-3 lg:grid-cols-5">
          {a.key_facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`flex flex-col-reverse gap-1 bg-white p-5 sm:p-7 ${
                i === a.key_facts.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <dt className="text-sm font-medium text-muted">{fact.label}</dt>
              <dd className="font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
