"use client";

import { Plane, Quote } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

type Props = {
  name: string;
  short: string;
  role: string;
  hometown: string;
  ukBase: string;
  bio: string;
  quote: string;
  portrait: ReactNode;
};

/** Committee member card: the quote slides over the portrait on hover, focus or tap. */
export function CommitteeCard({ name, short, role, hometown, ukBase, bio, quote, portrait }: Props) {
  const [open, setOpen] = useState(false);
  const quoteId = useId();

  return (
    <article className="group card flex h-full flex-col overflow-hidden p-3">
      <div className="relative aspect-square overflow-hidden rounded-t-full rounded-b-[1.25rem] bg-navy">
        {portrait}
        <div
          id={quoteId}
          className={`absolute inset-0 flex flex-col justify-end bg-[linear-gradient(180deg,rgb(11_16_51/0.15),rgb(11_16_51/0.92)_45%)] p-5 text-mist transition-opacity duration-300 group-hover:opacity-100 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <Quote className="size-7 text-sun" aria-hidden="true" />
          <p className="mt-2 font-display text-xl leading-snug italic">“{quote}”</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <p className="text-xs font-extrabold tracking-[0.14em] text-hibiscus uppercase">{role}</p>
        <h3 className="mt-1.5 text-2xl leading-tight font-semibold">{name}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-muted">
          {hometown}
          <Plane className="size-4 text-hibiscus" aria-hidden="true" />
          <span className="sr-only">to</span>
          {ukBase}
        </p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{bio}</p>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-pressed={open}
          aria-controls={quoteId}
          className="mt-auto inline-flex w-fit items-center gap-2 self-start rounded-full pt-4 text-sm font-bold text-navy underline decoration-sun decoration-2 underline-offset-4 hover:decoration-hibiscus"
        >
          <Quote className="size-4" aria-hidden="true" />
          {open ? "Hide quote" : `In ${short}'s words`}
        </button>
      </div>
    </article>
  );
}
