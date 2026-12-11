import { LifeBuoy, Luggage, Mail, Network, PartyPopper, Sparkles, Tent, Video } from "lucide-react";
import { imageSrc, promptToAlt, site } from "@/lib/content";
import { Photo, PhotoFallback, type IconType, type Tone } from "../Photo";
import { SongketBand } from "../art/Ornaments";
import { SectionHeading } from "../SectionHeading";

const icons: Record<number, IconType> = {
  1998: Mail,
  2001: PartyPopper,
  2006: Network,
  2012: LifeBuoy,
  2017: Luggage,
  2020: Video,
  2023: Tent,
  2026: Sparkles,
};
const tones: Tone[] = ["peach", "hibiscus", "navy", "leaf"];

export function History() {
  const h = site.history;

  return (
    <section id="history" aria-labelledby="history-title" className="cv bg-sand [contain-intrinsic-size:auto_3600px]">
      <SongketBand light />
      <div className="container-x py-24 lg:py-32">
        <SectionHeading id="history-title" eyebrow="02 · History" title={h.intro} align="center">
          <p className="text-muted">Eight moments that turned six students into a nationwide network.</p>
        </SectionHeading>

        <ol className="relative mt-16 lg:mt-24">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[15px] w-1 overflow-hidden rounded bg-navy/10 lg:left-1/2 lg:-translate-x-1/2">
            <span className="timeline-progress block h-full w-full bg-hibiscus" />
          </span>
          {h.milestones.map((m, i) => {
            const textFirst = i % 2 === 0;
            const hasPhoto = imageSrc(`history-${m.year}`) !== null;
            return (
              <li key={m.year} id={`year-${m.year}`} className="anchor relative grid gap-6 pb-16 pl-12 last:pb-0 lg:grid-cols-2 lg:gap-24 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-[7px] size-5 rotate-45 border-[3px] border-navy bg-sun lg:left-1/2 lg:-translate-x-1/2"
                />
                <div className={`reveal ${textFirst ? "lg:order-1 lg:text-right" : "lg:order-2"}`}>
                  <p className="font-display text-5xl font-semibold tracking-tight text-hibiscus sm:text-6xl">{m.year}</p>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-[1.75rem]">{m.title}</h3>
                  <p className={`mt-3 text-lg leading-relaxed text-muted ${textFirst ? "lg:ml-auto" : ""} max-w-md`}>{m.body}</p>
                </div>
                <div className={`reveal ${textFirst ? "lg:order-2" : "lg:order-1"}`}>
                  <div
                    className={`relative overflow-hidden rounded-[1.5rem] shadow-[0_24px_48px_-28px_rgb(11_16_51/0.5)] ${
                      hasPhoto ? "aspect-[4/3]" : "h-40 sm:h-52"
                    }`}
                  >
                    <Photo
                      name={`history-${m.year}`}
                      alt={promptToAlt(m.image_prompt)}
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      fallback={<PhotoFallback icon={icons[m.year] ?? Sparkles} tone={tones[i % tones.length]} watermark={String(m.year)} />}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
