import { useId, type SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  /** "light" = for cream backgrounds, "dark" = for navy backgrounds, "mono" = one colour (currentColor) */
  tone?: "light" | "dark" | "mono";
};

const HEAD = "M0 -376C58 -312 62 -240 0 -178C-62 -240 -58 -312 0 -376Z";
const WING = "M18 -164C112 -310 352 -320 468 -128C378 -150 300 -128 252 -68C204 -8 112 18 18 -22L78 -93Z";
const DIAMOND = "M0 -149L56 -93L0 -37L-56 -93Z";
const STEM = "M0 -6L36 62L0 152L-36 62Z";
const MOON = "M-352 34C-262 130 -144 178 0 178C144 178 262 130 352 34C330 232 184 346 0 346C-184 346 -330 232 -352 34Z";

/**
 * The Rantau UK mark: a wau bulan (moon kite) in a few bold shapes, so it still reads when tiny.
 * A kite flies far but stays tied to home: "Far from home, close at heart."
 * (The carved version used on the welcome screen is public/art/logo-heritage.svg.)
 */
export function WauMark({ tone = "light", ...props }: Props) {
  const id = useId();
  const mono = tone === "mono";
  const ink = mono ? "currentColor" : tone === "light" ? "#0b1033" : "#f5f6fa";
  const gold = mono ? "currentColor" : "#f5c400";
  const wing = mono ? "currentColor" : `url(#${id})`;

  return (
    <svg viewBox="-472 -380 944 730" aria-hidden="true" focusable="false" {...props}>
      {mono ? null : (
        <linearGradient id={id} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e23c55" />
          <stop offset="1" stopColor={tone === "light" ? "#8e1223" : "#c61f36"} />
        </linearGradient>
      )}
      <path d={HEAD} fill={ink} />
      <path d={WING} fill={wing} />
      <path d={WING} fill={wing} transform="scale(-1 1)" />
      <path d={DIAMOND} fill={gold} />
      <path d={STEM} fill={gold} />
      <path d={MOON} fill={ink} />
    </svg>
  );
}
