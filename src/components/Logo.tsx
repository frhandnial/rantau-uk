/** The badge seal with the name beside it: the seal's own lettering is too small to read in a header. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 rounded-lg ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG needs no image optimisation */}
      <img
        src="/art/logo-badge.svg"
        alt=""
        width={56}
        height={56}
        className="size-14 shrink-0 max-[350px]:size-10 transition-transform duration-500 group-hover:rotate-6"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.55rem] font-bold">
          Rantau <span className={tone === "light" ? "text-hibiscus" : "text-sun"}>UK</span>
        </span>
        <span className={`mt-1 text-[0.5rem] max-[389px]:hidden font-bold uppercase tracking-[0.16em] ${tone === "light" ? "text-muted" : "text-haze"}`}>
          Malaysian diaspora network
        </span>
        <span className="sr-only"> (back to top)</span>
      </span>
    </a>
  );
}
