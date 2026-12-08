import type { SVGProps } from "react";

/** Bunga raya (hibiscus) — five petals around a long stamen. */
export function Hibiscus({ petal = "#b4182d", ...props }: SVGProps<SVGSVGElement> & { petal?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...props}>
      <g fill={petal}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg} 50 50)`}
            d="M50 50C37 40 30 20 41 8c5-5 13-5 18 0 11 12 4 32-9 42Z"
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="9" fill="#6e0b18" />
      <path d="M50 50 70 26" stroke="#f5c400" strokeWidth="3" strokeLinecap="round" />
      <circle cx="71" cy="24" r="3.4" fill="#f5c400" />
      <circle cx="66" cy="22" r="2.4" fill="#f5c400" />
      <circle cx="74" cy="29" r="2.4" fill="#f5c400" />
    </svg>
  );
}

/** A tanglung-style lantern for the night market. */
export function Lantern(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 1.5v2.5" />
      <path d="M9 4h6" />
      <path d="M8 6.5C5.5 8 4.5 10.2 4.5 12.5S5.5 17 8 18.5h8c2.5-1.5 3.5-3.7 3.5-6S18.5 8 16 6.5Z" />
      <path d="M12 6.5v12M8.5 7.5c-1 1.5-1.4 3.2-1.4 5s.4 3.5 1.4 5M15.5 7.5c1 1.5 1.4 3.2 1.4 5s-.4 3.5-1.4 5" />
      <path d="M9 20.5h6M12 20.5v2" />
    </svg>
  );
}

/** A small wau kite as a line icon. */
export function KiteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 2.5c1.2 1.6 1.4 3.2 0 4.8-1.4-1.6-1.2-3.2 0-4.8Z" />
      <path d="M12 7.5c-3-1.3-6.8-1.5-9.5.9 2.8.8 5.4 2.6 9.5 2.6s6.7-1.8 9.5-2.6c-2.7-2.4-6.5-2.2-9.5-.9Z" />
      <path d="M12 11v4.5" />
      <path d="M5.5 15.5c2.2 5 10.8 5 13 0-3 2.4-10 2.4-13 0Z" />
    </svg>
  );
}

/** Repeating band of songket diamonds. */
export function SongketBand({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return <div aria-hidden="true" className={`${light ? "songket-band-light" : "songket-band"} ${className}`} />;
}
