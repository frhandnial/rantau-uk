import { memberInfo, site } from "@/lib/content";
import { CommitteeCard } from "../CommitteeCard";
import { Photo } from "../Photo";
import { SectionHeading } from "../SectionHeading";

const badgeTones = [
  "bg-navy text-sun",
  "bg-hibiscus text-mist",
  "bg-leaf text-mist",
  "bg-[#2a3375] text-sun",
];

function InitialsBadge({ initials, index }: { initials: string; index: number }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 grid place-items-center ${badgeTones[index % badgeTones.length]}`}>
      <div className="songket-tile absolute inset-0" />
      <span className="relative font-display text-7xl font-semibold tracking-tight">{initials}</span>
    </div>
  );
}

export function Committee() {
  const c = site.committee;

  return (
    <section id="committee" aria-labelledby="committee-title" className="cv bg-sand py-24 lg:py-32 [contain-intrinsic-size:auto_2400px]">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="committee-title" eyebrow="04 · Committee" title="Meet the committee">
            <p className="text-muted">{c.intro}</p>
          </SectionHeading>
          <p className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-mist">Term {c.term}</p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.members.map((m, i) => {
            const info = memberInfo(m);
            return (
              <li key={m.name} id={`member-${info.slug}`} className="anchor reveal">
                <CommitteeCard
                  name={m.name}
                  short={info.short}
                  role={m.role}
                  hometown={m.hometown}
                  ukBase={m.uk_base}
                  bio={m.bio}
                  quote={m.quote}
                  portrait={
                    <Photo
                      name={`committee-${info.slug}`}
                      alt={`Portrait of ${m.name}, ${m.role}`}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                      fallback={<InitialsBadge initials={info.initials} index={i} />}
                    />
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
