import { CalendarDays, Clock, HandHeart, MapPin, MessagesSquare, MicVocal, Soup, Store, Ticket } from "lucide-react";
import { site } from "@/lib/content";
import { Photo, PhotoFallback, type IconType, type Tone } from "../Photo";
import { FestivalMap } from "../art/FestivalMap";
import { KiteIcon, Lantern } from "../art/Ornaments";
import { StringLights } from "../art/Scenes";
import { Countdown, ProgrammeTabs, TicketPicker } from "../festival-widgets";
import { OpenFormButton } from "../forms";

const highlightArt: Record<
  string,
  { image: string; icon: IconType; tone: Tone; alt: string; layout: string; position?: string }
> = {
  "Jalan Makan": {
    image: "festival-makan",
    icon: Soup,
    tone: "hibiscus",
    alt: "Two plates of nasi kandar with fried chicken, cabbage and salted egg, beside glasses of teh tarik",
    layout: "lg:col-span-2 lg:row-span-2 min-h-[22rem] lg:min-h-[32rem]",
    position: "object-[50%_72%]",
  },
  "Pentas Utama — Main Stage": {
    image: "festival-stage",
    icon: MicVocal,
    tone: "navy",
    alt: "Silhouettes of dancers holding hands in a line on a smoky, spotlit stage",
    layout: "min-h-[20rem] lg:min-h-[19rem]",
    position: "object-top",
  },
  "Kampung Kids": {
    image: "festival-wau",
    icon: KiteIcon,
    tone: "leaf",
    alt: "Children playing together in a village, pulling friends along on a board with a palm frond",
    layout: "min-h-[22rem] lg:min-h-[19rem]",
    position: "object-[50%_22%]",
  },
  "Rantau Talks": {
    image: "festival-talks",
    icon: MessagesSquare,
    tone: "peach",
    alt: "A speaker on stage while people in the audience raise their hands",
    layout: "min-h-[18rem] lg:min-h-[15rem]",
  },
  "Pasar Malam": {
    image: "festival-night",
    icon: Lantern,
    tone: "navy",
    alt: "Paper lanterns and strings of lights above night market stalls",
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

      {/* intro, over the night-market wallpaper */}
      <div className="relative isolate">
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden lg:left-[40%]">
          <Photo name="wall-festival" alt="" sizes="(min-width: 1024px) 62vw, 100vw" quality={85} fallback={null} />
          <div className="absolute inset-0 bg-night/60 lg:bg-transparent lg:bg-[linear-gradient(90deg,var(--color-night)_0%,rgb(8_11_38/0.6)_14%,rgb(8_11_38/0)_42%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-night)_0%,transparent_10%,transparent_86%,var(--color-night)_100%)]" />
        </div>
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

        <div className="self-end lg:col-span-5 lg:col-start-8">
          <div className="rounded-[2rem] bg-night/92 p-6 ring-1 ring-white/15 sm:p-8">
            <p className="text-xs font-extrabold tracking-[0.18em] text-sun uppercase">Festival Rantau 2026 in numbers</p>
            <dl className="mt-5 grid grid-cols-2 gap-6">
              {f.last_year.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-haze">{s.label}</dt>
                  <dd className="font-display text-4xl font-semibold">{s.value}</dd>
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
      <div id="whats-on" className="anchor container-x mt-24">
        <h3 className="text-3xl font-semibold sm:text-4xl">What&apos;s on</h3>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {f.highlights.map((h) => {
            const art = highlightArt[h.title] ?? highlightArt["Pasar Malam"];
            return (
              <li key={h.title} className={`reveal group relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/10 ${art.layout}`}>
                <Photo
                  name={art.image}
                  alt={art.alt}
                  sizes={
                    art.layout.includes("col-span-2")
                      ? "(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw"
                      : "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
                  }
                  quality={85}
                  className={`transition-transform duration-700 group-hover:scale-105 ${art.position ?? ""}`}
                  fallback={<PhotoFallback icon={art.icon} tone={art.tone} iconClassName="size-16 -translate-y-14 lg:size-20" />}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/95 via-night/70 to-transparent p-6 pt-14 [text-shadow:0_1px_8px_rgb(8_11_38/0.9)]">
                  <h4 className="font-display text-2xl font-semibold text-mist">{h.title}</h4>
                  <p className="mt-1.5 max-w-md text-haze">{h.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* programme */}
      <div id="programme" className="anchor container-x mt-24 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-3xl font-semibold sm:text-4xl">Programme</h3>
          <p className="mt-2 text-haze">All times are UK time.</p>
        </div>
        <div className="lg:col-span-8">
          <ProgrammeTabs days={f.programme} />
        </div>
      </div>

      {/* site map */}
      <div id="site-map" className="anchor container-x mt-24">
        <h3 className="text-3xl font-semibold sm:text-4xl">Find your way</h3>
        <p className="mt-2 mb-8 text-haze">{f.venue}</p>
        <FestivalMap />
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
