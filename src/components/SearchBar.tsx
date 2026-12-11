"use client";

import { Search } from "lucide-react";
import dynamic from "next/dynamic";
import { startTransition, useEffect, useState } from "react";

// the search window and its index are only downloaded when someone is about to use them
const load = () => import("./SearchWindow");
const SearchWindow = dynamic(() => load().then((m) => m.SearchWindow));

export function SearchBar({ night }: { night: boolean }) {
  const [open, setOpen] = useState(false);
  const show = () => startTransition(() => setOpen(true));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]");
      const shortcut = (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing);
      if (!shortcut || document.querySelector("dialog[open]") || document.documentElement.classList.contains("intro-on")) return;
      event.preventDefault();
      startTransition(() => setOpen(true));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={show}
        onPointerEnter={load}
        onFocus={load}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K /"
        className={`flex size-11 flex-none items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors sm:w-44 sm:justify-start sm:px-4 md:w-64 xl:w-36 ${
          night ? "border-white/20 bg-white/10 text-haze hover:bg-white/15" : "border-navy/15 bg-white text-muted hover:border-navy/40"
        }`}
      >
        <Search className="size-[1.15rem] flex-none" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Search</span>
        <kbd aria-hidden="true" className={`ml-auto hidden rounded-md px-1.5 py-0.5 font-sans text-xs font-bold md:block ${night ? "bg-white/10" : "bg-navy/5"}`}>
          /
        </kbd>
      </button>
      {open ? <SearchWindow onClose={() => setOpen(false)} /> : null}
    </>
  );
}
