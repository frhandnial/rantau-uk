"use client";

import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { POPULAR, search } from "@/lib/search";
import { askAssistant } from "./Chat";
import { TargetLink } from "./TargetLink";

export function SearchWindow({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const typed = query.trim();
  const found = typed ? search(typed) : POPULAR;

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const close = () => ref.current?.close();

  // arrow keys walk from the box through the results and back
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const stops = [...(ref.current?.querySelectorAll<HTMLElement>("input, [data-go]") ?? [])];
    const at = stops.indexOf(document.activeElement as HTMLElement);
    const next = stops[at + (event.key === "ArrowDown" ? 1 : -1)];
    event.preventDefault();
    next?.focus();
  };

  return (
    <dialog
      ref={ref}
      className="sheet search-sheet"
      aria-label="Search Rantau UK"
      onClose={onClose}
      onKeyDown={onKey}
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <div className="flex max-h-[min(40rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-[1.75rem] bg-cream shadow-2xl">
        <form
          role="search"
          className="flex items-center gap-3 border-b border-navy/10 bg-white py-3 pr-3 pl-5"
          onSubmit={(event) => {
            event.preventDefault();
            results.current?.querySelector<HTMLElement>("[data-go]")?.click();
          }}
        >
          <Search className="size-5 flex-none text-hibiscus" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            maxLength={100}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tickets, food, people…"
            aria-label="Search this site"
            className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none placeholder:text-muted/80 focus-visible:outline-none"
          />
          <button type="button" onClick={close} className="grid size-11 flex-none place-items-center rounded-full hover:bg-sand" aria-label="Close search">
            <X className="size-5" />
          </button>
        </form>

        <div ref={results} className="overflow-y-auto overscroll-contain p-3">
          <p role="status" className="px-3 pt-1 pb-2 text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
            {!typed ? "Popular" : found.length ? `${found.length} result${found.length === 1 ? "" : "s"}` : "No results"}
          </p>
          <ul>
            {found.map((entry) => (
              <li key={`${entry.section}-${entry.title}-${entry.text}`}>
                <TargetLink
                  target={entry.target}
                  onGo={close}
                  className="group flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left hover:bg-sand focus-visible:bg-sand"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{entry.title}</span>
                    <span className="line-clamp-1 text-sm text-muted">{entry.text}</span>
                  </span>
                  <span className="hidden flex-none rounded-full bg-sand px-2.5 py-1 text-xs font-bold text-muted group-hover:bg-white sm:block">{entry.section}</span>
                  <ArrowRight className="size-4 flex-none text-hibiscus" aria-hidden="true" />
                </TargetLink>
              </li>
            ))}
          </ul>
          {typed ? (
            <button
              type="button"
              data-go
              onClick={() => {
                close();
                askAssistant(typed);
              }}
              className="mt-2 flex w-full items-center gap-3 rounded-2xl bg-navy px-4 py-3.5 text-left font-semibold text-mist hover:bg-ink-2"
            >
              <MessageCircle className="size-5 flex-none text-sun" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">Ask the assistant: “{typed}”</span>
            </button>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
