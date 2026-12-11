"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import outline from "@/content/heritage-outline.json";

declare global {
  interface Window {
    __introReady?: boolean;
  }
}

/** How long the opening animation runs before the page takes over. Matches globals.css. */
const LEAVE_MS = 1150;

/**
 * Runs while the page is still loading, before anything is painted. The welcome screen is
 * shown once per visit; it is skipped for links into the page and for people who prefer
 * reduced motion. "?intro" always shows it. If the app never starts, it lifts by itself.
 */
const INTRO_SCRIPT = `(function(){try{
var root=document.documentElement,seen=false;
if(location.hash)root.classList.add("cv-off");
try{seen=!!sessionStorage.getItem("rt-intro")}catch(e){}
var force=/[?&]intro\\b/.test(location.search);
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(!force&&(seen||location.hash))return;
root.classList.add("intro-on");
setTimeout(function(){if(!window.__introReady)root.classList.remove("intro-on")},8000);
}catch(e){}})()`;

/** The welcome screen: the Rantau UK kite draws itself; click it to fly into the site. */
export function Intro({ tagline }: { tagline: string }) {
  const screen = useRef<HTMLDivElement>(null);
  const kite = useRef<HTMLButtonElement>(null);
  const enter = useRef<(quick?: boolean) => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const el = screen.current;
    if (!el || !root.classList.contains("intro-on")) return;
    window.__introReady = true;

    // Keep keyboard and screen reader focus on the welcome screen while it is up.
    const behind = Array.from(el.parentElement?.children ?? []).filter(
      (node): node is HTMLElement => node instanceof HTMLElement && node !== el && node.tagName !== "SCRIPT",
    );
    behind.forEach((node) => (node.inert = true));
    window.scrollTo(0, 0);
    kite.current?.focus({ preventScroll: true });

    let timer = 0;
    let done = false;
    const finish = () => {
      root.classList.remove("intro-on");
      document.getElementById("main")?.focus({ preventScroll: true });
    };
    enter.current = (quick = false) => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("rt-intro", "1");
      } catch {}
      behind.forEach((node) => (node.inert = false));
      el.classList.add(quick ? "intro-fade" : "intro-leave");
      timer = window.setTimeout(finish, quick ? 350 : LEAVE_MS);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") enter.current(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
      behind.forEach((node) => (node.inert = false));
    };
  }, []);

  return (
    <>
      {/* runs during page load only, so React is told to treat it as plain text afterwards */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }}
      />
      <div ref={screen} className="intro" role="dialog" aria-label="Welcome to Rantau UK" onClick={() => enter.current()}>
        <div aria-hidden="true" className="intro-stars" />
        <div aria-hidden="true" className="songket-tile intro-lattice" />
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative static SVG */}
        <img src="/art/lights.svg" alt="" aria-hidden="true" className="intro-lights" />

        <p className="intro-demo">Demo content — fictional organisation</p>

        <div className="intro-body">
          <button ref={kite} type="button" className="intro-kite" aria-label="Enter the Rantau UK website">
            {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG needs no image optimisation */}
          <img src="/art/logo-heritage.svg" alt="" width={1220} height={1220} className="intro-art" />
          <svg viewBox={outline.viewBox} aria-hidden="true" focusable="false" className="intro-thread">
            {outline.paths.map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
          </svg>
        </button>
          <p className="intro-title">
            Rantau <span>UK</span>
          </p>
          <p className="intro-tag">{tagline}</p>
          <p aria-hidden="true" className="intro-cue">
            <i />
            <span className="intro-cue-mouse">Click the kite to enter</span>
            <span className="intro-cue-touch">Tap the kite to enter</span>
          </p>
        </div>

        <button
          type="button"
          className="intro-skip"
          onClick={(event) => {
            event.stopPropagation();
            enter.current(true);
          }}
        >
          Skip intro <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
