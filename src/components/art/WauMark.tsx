import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  /** "light" = for cream backgrounds, "dark" = for navy backgrounds, "mono" = one colour (currentColor) */
  tone?: "light" | "dark" | "mono";
};

/**
 * The Rantau UK mark: a wau bulan (moon kite) built from songket diamonds.
 * A kite flies far but stays tied to home: "Far from home, close at heart."
 */
export function WauMark({ tone = "light", ...props }: Props) {
  const body = tone === "mono" ? "currentColor" : tone === "light" ? "#0b1033" : "#f5f6fa";
  const wing = tone === "mono" ? "currentColor" : "#b4182d";
  const gold = tone === "mono" ? "currentColor" : "#f5c400";
  const inner = tone === "mono" ? "transparent" : body;

  return (
    <svg viewBox="0 0 100 104" aria-hidden="true" focusable="false" {...props}>
      {/* head */}
      <path d="M50 2c5 6.5 7 13.5 0 22-7-8.5-5-15.5 0-22Z" fill={body} />
      {/* wings */}
      <path
        d="M50 25.5C37 20.5 17 18.5 2 30.5c11.5 3 20.5 9.5 30 13.8 6.6 3 12.6 2.6 18-.6 5.4 3.2 11.4 3.6 18 .6 9.5-4.3 18.5-10.8 30-13.8-15-12-35-10-48-5Z"
        fill={wing}
      />
      {/* songket diamond on the wings */}
      <path d="M50 26.5 59.5 36 50 45.5 40.5 36Z" fill={gold} />
      <path d="M50 31.5 54.5 36 50 40.5 45.5 36Z" fill={inner} />
      {/* waist */}
      <path d="M50 47c-4 7.5-5.5 15-4 22.5h8c1.5-7.5 0-15-4-22.5Z" fill={gold} />
      {/* crescent-moon tail */}
      <path d="M13 69c9 27 65 27 74 0-12.5 14-61.5 14-74 0Z" fill={body} />
    </svg>
  );
}
