import { ArrowRight, AtSign, Handshake, HeartHandshake, Mail, MapPin, Phone, Quote, UsersRound, UserPlus } from "lucide-react";
import { site } from "@/lib/content";
import { WauMark } from "../art/WauMark";
import { OpenFormButton, type FormKind } from "../forms";
import type { IconType } from "../Photo";
import { SectionHeading } from "../SectionHeading";

export function Testimonials() {
  const t = site.optional_extras.testimonials;
  return (
    <section id="voices" aria-labelledby="voices-title" data-night className="night bg-night pb-24 text-mist">
      <div className="container-x">
        <h2 id="voices-title" className="text-center text-3xl font-semibold sm:text-4xl">
          Voices of <span lang="ms" className="italic text-sun">anak rantau</span>
        </h2>
        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {t.map((item) => (
            <li key={item.name} className="reveal">
              <figure className="relative h-full rounded-[1.75rem] bg-white/[0.05] p-8 ring-1 ring-white/10">
                <Quote className="size-9 text-sun" aria-hidden="true" />
                <blockquote className="mt-4 font-display text-2xl leading-snug italic">“{item.quote}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <strong className="text-mist">{item.name}</strong>
                  <span className="text-haze"> · {item.context}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const involvement: Record<string, { kind: FormKind; icon: IconType; cta: string }> = {
  "Become a member": { kind: "member", icon: UserPlus, cta: "Join — it's free" },
  Volunteer: { kind: "volunteer", icon: HeartHandshake, cta: "Volunteer" },
  "Affiliate your association": { kind: "affiliate", icon: UsersRound, cta: "Affiliate" },
  "Partner with us": { kind: "partner", icon: Handshake, cta: "Partner with us" },
};

export function GetInvolved() {
  const items = site.optional_extras.get_involved;
  return (
    <section id="join" aria-labelledby="join-title" className="py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading id="join-title" eyebrow="Get involved" title={site.about.hero_cta_secondary.label} align="center">
          <p className="text-muted">Everyone with a connection to Malaysia is welcome. Pick how you&apos;d like to be part of it.</p>
        </SectionHeading>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const meta = involvement[item.title] ?? { kind: "member" as FormKind, icon: UserPlus, cta: "Get in touch" };
            const Icon = meta.icon;
            const featured = i === 0;
            return (
              <li
                key={item.title}
                className={`reveal relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 ${
                  featured ? "night bg-navy text-mist" : "card"
                }`}
              >
                {featured ? <div className="songket-tile absolute inset-0" aria-hidden="true" /> : null}
                <span
                  className={`relative grid size-14 place-items-center rounded-2xl ${featured ? "bg-sun text-navy" : "bg-sand text-hibiscus"}`}
                >
                  <Icon className="size-7" strokeWidth={1.8} />
                </span>
                <h3 className="relative mt-6 text-2xl font-semibold">{item.title}</h3>
                <p className={`relative mt-2 mb-6 leading-relaxed ${featured ? "text-haze" : "text-muted"}`}>{item.body}</p>
                <OpenFormButton
                  kind={meta.kind}
                  className={`btn relative mt-auto w-full ${featured ? "btn-sun" : "btn-ghost text-navy"}`}
                >
                  {meta.cta}
                  <ArrowRight aria-hidden="true" />
                </OpenFormButton>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const c = site.contact;
  const socials = [
    { label: "Instagram", handle: c.social.instagram },
    { label: "TikTok", handle: c.social.tiktok },
    { label: "Facebook", handle: c.social.facebook },
    { label: "LinkedIn", handle: c.social.linkedin },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand py-24 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="contact-title" eyebrow="Contact" title="Say hello">
            <p className="text-muted">Questions, ideas or just want to find your nearest association? We&apos;d love to hear from you.</p>
          </SectionHeading>
          <WauMark className="sway mt-10 hidden w-24 lg:block" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          <div className="card p-7">
            <Mail className="size-6 text-hibiscus" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold">Email</h3>
            <p className="mt-2 text-muted">
              General: <a className="font-semibold text-navy underline decoration-sun decoration-2 underline-offset-4" href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="mt-1 text-muted">
              Festival: <a className="font-semibold text-navy underline decoration-sun decoration-2 underline-offset-4" href={`mailto:${c.festival_email}`}>{c.festival_email}</a>
            </p>
          </div>
          <div className="card p-7">
            <Phone className="size-6 text-hibiscus" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold">Welfare helpline</h3>
            <p className="mt-2 font-semibold">{c.helpline}</p>
            <p className="mt-1 text-sm text-muted">Run by volunteers on a rota.</p>
          </div>
          <div className="card p-7">
            <MapPin className="size-6 text-hibiscus" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold">Address</h3>
            <p className="mt-2 text-muted">{c.address}</p>
          </div>
          <div className="card p-7">
            <AtSign className="size-6 text-hibiscus" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold">Social</h3>
            <ul className="mt-2 grid gap-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href="#" className="text-muted hover:text-navy">
                    <span className="font-semibold text-navy">{s.label}</span> {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-muted sm:col-span-2">
            All contact details are samples for a fictional organisation. Social links go nowhere on purpose.
          </p>
        </div>
      </div>
    </section>
  );
}
