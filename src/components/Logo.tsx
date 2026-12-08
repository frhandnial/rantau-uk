import { WauMark } from "./art/WauMark";

export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 rounded-lg ${className}`}>
      <WauMark tone={tone} className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-12" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-semibold tracking-tight">
          Rantau <span className={tone === "light" ? "text-hibiscus" : "text-sun"}>UK</span>
        </span>
        <span className={`mt-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] ${tone === "light" ? "text-muted" : "text-haze"}`}>
          Diaspora network
        </span>
        <span className="sr-only"> (back to top)</span>
      </span>
    </a>
  );
}
