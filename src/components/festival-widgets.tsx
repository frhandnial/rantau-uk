"use client";

import { CircleCheck, Minus, Plus, Ticket as TicketIcon } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { EARLY_BIRD_END, FESTIVAL_END, FESTIVAL_START, priceValue, type ProgrammeDay, type Ticket } from "@/lib/content";

/* ---------- current time, read only in the browser (null while prerendering) ---------- */
function subscribeSecond(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}
const nowSeconds = () => Math.floor(Date.now() / 1000);
const noTimeOnServer = () => null;

function useNowSeconds(): number | null {
  return useSyncExternalStore(subscribeSecond, nowSeconds, noTimeOnServer);
}

/* the ticket picker only needs to know if early-bird has ended: check once a minute */
function subscribeMinute(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}
const nowMinuteSeconds = () => Math.floor(Date.now() / 60_000) * 60;

function useNowMinutes(): number | null {
  return useSyncExternalStore(subscribeMinute, nowMinuteSeconds, noTimeOnServer);
}

/* ---------- Countdown ---------- */
const START_S = Date.parse(FESTIVAL_START) / 1000;
const END_S = Date.parse(FESTIVAL_END) / 1000;

export function Countdown() {
  const now = useNowSeconds();
  const left = now === null ? null : Math.max(0, START_S - now);
  const live = now !== null && now >= START_S && now < END_S;
  const over = now !== null && now >= END_S;

  const parts =
    left === null
      ? null
      : [
          { label: "days", value: Math.floor(left / 86400) },
          { label: "hours", value: Math.floor((left % 86400) / 3600) },
          { label: "mins", value: Math.floor((left % 3600) / 60) },
          { label: "secs", value: left % 60 },
        ];

  if (live || over) {
    return (
      <p className="rounded-2xl bg-sun px-5 py-4 font-display text-2xl font-semibold text-navy">
        {live ? "Festival Rantau is on now — see you at the gates!" : "That's a wrap for 2027. Jumpa lagi next year!"}
      </p>
    );
  }

  return (
    <div>
      <p className="sr-only">Festival Rantau starts on Saturday 12 June 2027 at 11:00 UK time.</p>
      <div className="grid max-w-md grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
        {(parts ?? [
          { label: "days", value: -1 },
          { label: "hours", value: -1 },
          { label: "mins", value: -1 },
          { label: "secs", value: -1 },
        ]).map((p) => (
          <div key={p.label} className="rounded-2xl bg-white/[0.07] px-2 py-3 text-center ring-1 ring-white/10">
            <span className="block font-display text-3xl font-semibold text-sun tabular-nums sm:text-4xl">
              {p.value < 0 ? "––" : String(p.value).padStart(2, "0")}
            </span>
            <span className="mt-1 block text-[0.7rem] font-bold tracking-[0.16em] text-haze uppercase">{p.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-haze">until the gates open · UK time</p>
    </div>
  );
}

/* ---------- Programme tabs ---------- */
const DAY_EVENT = "rantau:programme-day";

/** Switch the programme to a day (0 = Saturday), e.g. from a search result. */
export const showProgrammeDay = (day: number) => window.dispatchEvent(new CustomEvent(DAY_EVENT, { detail: { day } }));

export function ProgrammeTabs({ days }: { days: ProgrammeDay[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  useEffect(() => {
    const show = (event: Event) => {
      const day = (event as CustomEvent<{ day?: number }>).detail?.day ?? 0;
      if (day >= 0 && day < days.length) setSelected(day);
    };
    window.addEventListener(DAY_EVENT, show);
    return () => window.removeEventListener(DAY_EVENT, show);
  }, [days.length]);

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % days.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + days.length) % days.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = days.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Festival days" className="inline-flex rounded-full bg-white/[0.07] p-1.5 ring-1 ring-white/10">
        {days.map((day, i) => (
          <button
            key={day.day}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${i}`}
            aria-selected={selected === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-11 rounded-full px-5 py-2 text-sm font-bold transition-colors sm:text-base ${
              selected === i ? "bg-sun text-navy" : "text-mist hover:bg-white/10"
            }`}
          >
            {day.day}
          </button>
        ))}
      </div>

      {days.map((day, i) => (
        <div
          key={day.day}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={selected !== i}
          tabIndex={0}
          className="mt-8 rounded-2xl"
        >
          <ol className="relative">
            <span aria-hidden="true" className="absolute top-5 bottom-5 left-[5.25rem] w-px bg-white/15" />
            {day.items.map((item) => (
              <li key={item.time} className="relative grid grid-cols-[4.5rem_1.5rem_1fr] items-start gap-2 py-3.5">
                <span className="font-display text-xl leading-7 font-semibold text-sun tabular-nums">{item.time}</span>
                <span aria-hidden="true" className="mx-auto mt-[9px] block size-2.5 rotate-45 bg-sun ring-4 ring-night" />
                <span className="text-lg leading-7 text-mist">{item.title}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

/* ---------- Ticket picker (demo checkout, no payment) ---------- */
const EARLY_END_S = Date.parse(EARLY_BIRD_END) / 1000;
const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 0 });

export function TicketPicker({ tickets }: { tickets: Ticket[] }) {
  const [qty, setQty] = useState<number[]>(() => tickets.map(() => 0));
  const [done, setDone] = useState(false);
  const now = useNowMinutes();
  const earlyOpen = now === null || now <= EARLY_END_S;

  const available = (t: Ticket) => !/early/i.test(t.type) || earlyOpen;
  const lines = tickets
    .map((t, i) => ({ t, n: available(t) ? qty[i] : 0, total: (available(t) ? qty[i] : 0) * priceValue(t.price) }))
    .filter((l) => l.n > 0);
  const count = lines.reduce((sum, l) => sum + l.n, 0);
  const total = lines.reduce((sum, l) => sum + l.total, 0);

  const change = (index: number, delta: number) =>
    setQty((q) => q.map((v, i) => (i === index ? Math.min(10, Math.max(0, v + delta)) : v)));

  if (done) {
    return (
      <div className="rounded-[1.75rem] bg-white/[0.06] p-8 text-center ring-1 ring-white/10" role="status">
        <CircleCheck className="mx-auto size-14 text-sun" strokeWidth={1.6} />
        <h4 className="mt-4 font-display text-3xl font-semibold">You&apos;re on the (pretend) list!</h4>
        <p className="mx-auto mt-3 max-w-md text-haze">
          This is a demo for a fictional festival: no payment was taken and no tickets were issued.
        </p>
        <button
          type="button"
          className="btn btn-ghost btn-ghost-night mt-6 text-mist"
          onClick={() => {
            setDone(false);
            setQty(tickets.map(() => 0));
          }}
        >
          Start again
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <ul className="grid gap-3">
        {tickets.map((t, i) => {
          const open = available(t);
          const isEarly = /early/i.test(t.type);
          return (
            <li
              key={t.type}
              className={`flex items-center justify-between gap-4 rounded-2xl p-4 ring-1 sm:p-5 ${
                isEarly ? "bg-sun/10 ring-sun/40" : "bg-white/[0.05] ring-white/10"
              } ${open ? "" : "opacity-50"}`}
            >
              <div className="min-w-0">
                {isEarly && open ? (
                  <span className="mb-1.5 inline-block rounded-full bg-sun px-2 py-0.5 text-[0.68rem] font-extrabold tracking-wide text-navy uppercase">
                    Best value
                  </span>
                ) : null}
                <p className="leading-snug font-semibold text-mist">{t.type}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-sun">{open ? t.price : "Ended"}</p>
              </div>
              <div className="flex flex-none items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-full bg-white/10 text-mist hover:bg-white/20 disabled:opacity-30"
                  onClick={() => change(i, -1)}
                  disabled={!open || qty[i] === 0}
                  aria-label={`Remove one ${t.type}`}
                >
                  <Minus className="size-4" />
                </button>
                <output className="w-7 text-center text-lg font-bold text-mist tabular-nums" aria-live="polite" aria-label={`${t.type} quantity`}>
                  {open ? qty[i] : 0}
                </output>
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-full bg-sun text-navy hover:bg-sun-soft disabled:opacity-30"
                  onClick={() => change(i, 1)}
                  disabled={!open || qty[i] >= 10}
                  aria-label={`Add one ${t.type}`}
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col rounded-[1.75rem] bg-mist p-6 text-navy sm:p-7">
        <h4 className="flex items-center gap-2 font-display text-2xl font-semibold">
          <TicketIcon className="size-6 text-hibiscus" aria-hidden="true" /> Your order
        </h4>
        {lines.length === 0 ? (
          <p className="mt-4 text-muted">Pick your passes with the + buttons. Under 12s go free.</p>
        ) : (
          <ul className="mt-4 grid gap-2 text-sm">
            {lines.map((l) => (
              <li key={l.t.type} className="flex justify-between gap-4">
                <span>
                  {l.n} × {l.t.type}
                </span>
                <span className="font-semibold">{l.total === 0 ? "Free" : gbp.format(l.total)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-6">
          <div className="flex items-baseline justify-between border-t border-navy/15 pt-4">
            <span className="font-semibold">Total</span>
            <span className="font-display text-3xl font-semibold" aria-live="polite">
              {gbp.format(total)}
            </span>
          </div>
          <button type="button" className="btn btn-navy mt-5 w-full" disabled={count === 0} onClick={() => setDone(true)}>
            Checkout (demo)
          </button>
          <p className="mt-3 text-xs text-muted">Demo checkout: no payment is taken and no tickets are issued.</p>
        </div>
      </div>
    </div>
  );
}
