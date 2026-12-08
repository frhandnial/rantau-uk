import { CalendarDays, Clock, HandHeart, MapPin, MessagesSquare, MicVocal, Soup, Store, Ticket } from "lucide-react";
import { promptToAlt, site } from "@/lib/content";
import { Photo, PhotoFallback, type IconType, type Tone } from "../Photo";
import { FestivalMap } from "../art/FestivalMap";
import { KiteIcon, Lantern } from "../art/Ornaments";
import { StringLights } from "../art/Scenes";
import { Countdown, ProgrammeTabs, TicketPicker } from "../festival-widgets";
import { OpenFormButton } from "../forms";

const highlightArt: Record<string, { image: string; icon: IconType; tone: Tone; alt: string; layout: string }> = {
  "Jalan Makan": {
    image: "festival-satay",
    icon: Soup,
    tone: "hibiscus",
    alt: "Close-up of satay grilling over charcoal with smoke in the evening light",
    layout: "lg:col-span-2 lg:row-span-2 min-h-[22rem] lg:min-h-[32rem]",
  },
  "Pentas Utama — Main Stage": {
    image: "festival-stage",
    icon: MicVocal,
    tone: "navy",
    alt: "A sape player and traditional dancers on an outdoor stage at dusk",
    layout: "min-h-[18rem] lg:min-h-[15rem]",
  },
  "Kampung Kids": {
    image: "festival-wau",
    icon: KiteIcon,
    tone: "leaf",
    alt: "Children flying handmade wau kites in a park",
    layout: "min-h-[18rem] lg:min-h-[15rem]",
  },
  "Rantau Talks": {
    image: "festival-talks",
    icon: MessagesSquare,
    tone: "peach",
    alt: "A speaker with a microphone in a small marquee, audience on folding chairs",
    layout: "min-h-[18rem] lg:min-h-[15rem]",
  },
  "Pasar Malam": {
    image: "festival-night",
    icon: Lantern,
    tone: "navy",
    alt: "Night market stalls under warm string lights",
    layout: "lg:col-span-2 min-h-[18rem] lg:min-h-[15rem]",
  },
};

export function Festival() {
  const f = site.flagship_event;
  const [ticketsCta, volunteerCta, stallsCta] = f.ctas;
  const stallsPlanned = f.highlights[0]?.body.match(/\d+/)?.[0] ?? "60";
  const volunteers = f.last_year.find((s) => /volunteer/i.test(s.label))?.value ?? "120";

  return (
    <section id="festival" aria-labelledby="festival-title" data-night className="cv night relative bg-night text-mist [contain-intrinsic-size:auto_5200px]">
      <StringLights className="absolute inset-x-0 top-0 h-20 sm:h-28" />

      {/* intro */}
      <div className="container-x relative grid gap-12 pt-32 pb-20 sm:pt-40 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="eyebrow">05 · Flagship event · {f.edition}</p>
          <h2 id="festival-title" className="mt-5 text-5xl leading-[1] font-semibold tracking-tight sm:text-7xl">
            {f.name}
          </h2>
          <p className="mt-5 font-display text-2xl text-sun italic sm:text-3xl">{f.tagline}</p>

          <ul className="mt-8 grid gap-3 text-lg">
            <li className="flex items-center gap-3">
              <CalendarDays className="size-5 text-sun" aria-hidden="true" />
              <span>
                <time dateTime={f.dates.start}>{f.dates.display}</time>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-5 text-sun" aria-hidden="true" />
              {f.hours}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-5 text-sun" aria-hidden="true" />
              {f.venue}
            </li>
          </ul>

          <div className="mt-10">
            <Countdown />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={ticketsCta.href} className="btn btn-sun">
              <Ticket aria-hidden="true" />
              {ticketsCta.label}
            </a>
            <a href={volunteerCta.href} className="btn btn-ghost text-mist">
              {volunteerCta.label}
            </a>
            <a href={stallsCta.href} className="btn btn-ghost text-mist">
              {stallsCta.label}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/10 lg:h-full lg:min-h-[30rem]">
            <div className="relative aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto">
              <Photo
                name="festival-wide"
                alt={promptToAlt(f.image_prompts[0])}
                sizes="(min-width: 1024px) 45vw, 92vw"
                fallback={<PhotoFallback icon={Store} tone="hibiscus" iconClassName="size-24 lg:-translate-y-16" watermark="2027" />}
              />
            </div>
            <div className="relative bg-ink p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-transparent lg:bg-gradient-to-t lg:from-night lg:via-night/80 lg:to-transparent lg:pt-20">
              <p className="text-xs font-extrabold tracking-[0.18em] text-sun uppercase">Festival Rantau 2026 in numbers</p>
              <dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {f.last_year.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-haze">{s.label}</dt>
                    <dd className="font-display text-3xl font-semibold">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x">
        <p className="max-w-3xl font-display text-2xl leading-snug sm:text-[1.9rem]">{f.description}</p>
      </div>

      {/* highlights */}
      <div className="container-x mt-24">
        <h3 className="text-3xl font-semibold sm:text-4xl">What&apos;s on</h3>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {f.highlights.map((h) => {
            const art = highlightArt[h.title] ?? highlightArt["Pasar Malam"];
            return (
              <li key={h.title} className={`reveal group relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/10 ${art.layout}`}>
                <Photo
                  name={art.image}
                  alt={art.alt}
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 92vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                  fallback={<PhotoFallback icon={art.icon} tone={art.tone} iconClassName="size-16 -translate-y-14 lg:size-20" />}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/85 to-transparent p-6 pt-24">
                  <h4 className="font-display text-2xl font-semibold text-mist">{h.title}</h4>
                  <p className="mt-1.5 max-w-md text-haze">{h.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* programme + map */}
      <div className="container-x mt-24 grid gap-14 lg:grid-cols-2">
        <div id="programme" className="anchor">
          <h3 className="text-3xl font-semibold sm:text-4xl">Programme</h3>
          <p className="mt-2 text-haze">All times are UK time.</p>
          <div className="mt-8">
            <ProgrammeTabs days={f.programme} />
          </div>
        </div>
        <div>
          <h3 className="text-3xl font-semibold sm:text-4xl">Find your way</h3>
          <p className="mt-2 mb-8 text-haze">{f.venue}</p>
          <FestivalMap />
        </div>
      </div>

      {/* tickets */}
      <div id="tickets" className="anchor container-x mt-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-4 ring-1 ring-white/10 sm:p-10">
          <div className="songket-tile absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative">
            <h3 className="text-3xl font-semibold sm:text-4xl">Tickets</h3>
            <p className="mt-2 max-w-2xl text-haze">
              Day passes for {f.dates.display}. Everyone is welcome, Malaysian or not.
            </p>
            <div className="mt-8">
              <TicketPicker tickets={f.tickets} />
            </div>
          </div>
        </div>
      </div>

      {/* volunteer + stalls */}
      <div className="container-x mt-8 grid gap-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div id="volunteer" className="anchor reveal rounded-[1.75rem] bg-white/[0.05] p-8 ring-1 ring-white/10">
          <HandHeart className="size-9 text-sun" strokeWidth={1.6} aria-hidden="true" />
          <h3 className="mt-5 text-3xl font-semibold">Volunteer at the festival</h3>
          <p className="mt-3 text-haze">
            {volunteers} volunteers made Festival Rantau 2026 happen. Join the crew: gotong-royong at its best.
          </p>
          <OpenFormButton kind="volunteer" className="btn btn-sun mt-6">
            Volunteer with us
          </OpenFormButton>
        </div>
        <div id="stalls" className="anchor reveal rounded-[1.75rem] bg-white/[0.05] p-8 ring-1 ring-white/10">
          <Store className="size-9 text-sun" strokeWidth={1.6} aria-hidden="true" />
          <h3 className="mt-5 text-3xl font-semibold">Apply for a stall</h3>
          <p className="mt-3 text-haze">
            {stallsPlanned} stalls are planned for 2027. Bring a taste of your state to Jalan Makan or the Pasar Malam.
          </p>
          <OpenFormButton kind="stall" className="btn btn-sun mt-6">
            Apply for a stall
          </OpenFormButton>
        </div>
      </div>
    </section>
  );
}
