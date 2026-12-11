"use client";

import { Menu, Ticket, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/nav";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";

export function SiteHeader() {
  const [active, setActive] = useState("");
  const [night, setNight] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // Off-screen sections have only estimated heights until they are laid out (.cv), which
    // can make a jump land in the wrong place. Lay them all out before the first jump.
    const root = document.documentElement;
    const layOutAll = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) root.classList.add("cv-off");
    };
    document.addEventListener("click", layOutAll, true);

    // Highlight the menu item for the section in the middle of the screen.
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const hero = document.getElementById("top");
    for (const item of NAV) {
      const el = document.getElementById(item.id);
      if (el) spy.observe(el);
    }
    if (hero) spy.observe(hero);

    // Switch the header to its night look while a night section sits under it.
    const under = new Set<Element>();
    const dark = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) under.add(entry.target);
          else under.delete(entry.target);
        }
        setNight(under.size > 0);
      },
      { rootMargin: "0px 0px -92% 0px" },
    );
    document.querySelectorAll("[data-night]").forEach((el) => dark.observe(el));

    return () => {
      document.removeEventListener("click", layOutAll, true);
      spy.disconnect();
      dark.disconnect();
    };
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <header
      data-theme={night ? "night" : "day"}
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-500 ${
        night ? "border-white/10 bg-night/85 text-mist" : "border-navy/10 bg-cream/85 text-navy"
      }`}
    >
      <p className="bg-sun px-4 py-1.5 text-center text-xs font-bold tracking-wide text-navy">
        Demo content — fictional organisation
        <span className="hidden font-medium sm:inline"> · Rantau UK was invented for the WEB &apos;26 hackathon</span>
      </p>
      <div className="container-x flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Logo tone={night ? "dark" : "light"} />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const current = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? "location" : undefined}
                    className={`relative rounded-full px-3 py-2 text-[0.92rem] font-semibold transition-colors ${
                      current
                        ? night
                          ? "bg-white/10 text-sun"
                          : "bg-navy text-mist"
                        : night
                          ? "hover:bg-white/10"
                          : "hover:bg-navy/5"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <SearchBar night={night} />
          <a href="#tickets" className="btn btn-sun hidden min-h-11 px-5 py-2.5 sm:inline-flex">
            <Ticket aria-hidden="true" /> Get tickets
          </a>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            className={`grid size-11 place-items-center rounded-full xl:hidden ${night ? "bg-white/10" : "bg-navy text-mist"}`}
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu-sheet" aria-label="Menu">
        <div className="songket-tile flex h-full flex-col">
          <div className="container-x flex h-[5.75rem] items-center justify-between">
            <span className="font-display text-2xl font-semibold">Menu</span>
            <button
              type="button"
              onClick={closeMenu}
              className="grid size-11 place-items-center rounded-full bg-white/10"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>
          <nav aria-label="Menu" className="container-x flex-1 overflow-y-auto pb-10">
            <ul className="grid gap-1">
              {NAV.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    className="flex items-baseline gap-4 rounded-2xl px-3 py-3 font-display text-3xl font-semibold hover:bg-white/10"
                  >
                    <span className="font-sans text-sm font-bold text-sun">0{i + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#tickets" onClick={closeMenu} className="btn btn-sun mt-8 w-full">
              <Ticket aria-hidden="true" /> Get Festival Rantau tickets
            </a>
            <p className="mt-6 text-sm text-haze">Demo content — fictional organisation.</p>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
