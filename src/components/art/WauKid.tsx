// the wau bulan: broad wings above a crescent moon
const WING = "M-37-11C-22-30 22-30 37-11C20 3-20 3-37-11Z";
const TAIL = "M-20 5C-20 34 20 34 20 5C13 18-13 18-20 5Z";
const box = "absolute inset-0 size-full overflow-visible";

/** Bunga's head and shoulders, in a 120 x 150 drawing: two buns and a bunga raya in her hair. */
function Kid() {
  return (
    <>
      {/* buns and the hair behind the head */}
      <circle cx="37" cy="72" r="10" fill="#1d1410" stroke="#0b1033" strokeWidth="2" />
      <circle cx="79" cy="72" r="10" fill="#1d1410" stroke="#0b1033" strokeWidth="2" />
      <circle cx="58" cy="90" r="25.500" fill="#1d1410" />
      {/* baju and songket collar */}
      <path d="M27 152c0-27 11-39 31-39s31 12 31 39Z" fill="#2a3f9e" stroke="#0b1033" strokeWidth="2.200" />
      <path d="M50 113c2 7 14 7 16 0l-2 13h-12Z" fill="#f5c400" stroke="#0b1033" strokeWidth="1.600" strokeLinejoin="round" />
      <g fill="#f5c400">
        <circle cx="42" cy="133" r="2" />
        <circle cx="74" cy="133" r="2" />
        <circle cx="58" cy="136" r="2" />
      </g>
      {/* head and fringe */}
      <circle cx="36" cy="94" r="5" fill="#b97a50" stroke="#0b1033" strokeWidth="2" />
      <circle cx="80" cy="94" r="5" fill="#b97a50" stroke="#0b1033" strokeWidth="2" />
      <circle cx="58" cy="92" r="22" fill="#c98a5e" stroke="#0b1033" strokeWidth="2.200" />
      <path d="M36 90c0-14 8-21 22-21s22 7 22 21c-6-9-13-12-22-12s-16 3-22 12Z" fill="#1d1410" />
      {/* face */}
      <g className="kid-eyes" fill="#0b1033">
        <ellipse cx="50" cy="93" rx="2.700" ry="3.400" />
        <ellipse cx="66" cy="93" rx="2.700" ry="3.400" />
        <path d="M47.500 91l-3-2M68.500 91l3-2" stroke="#0b1033" strokeWidth="1.500" strokeLinecap="round" />
      </g>
      <circle cx="44.500" cy="100" r="3.400" fill="#d63a50" opacity=".38" />
      <circle cx="71.500" cy="100" r="3.400" fill="#d63a50" opacity=".38" />
      <path d="M50 100c3 8 13 8 16 0Z" fill="#8e1223" stroke="#0b1033" strokeWidth="1.600" strokeLinejoin="round" />
      {/* bunga raya */}
      <g transform="translate(79 80) scale(1.05)">
        {[0, 72, 144, 216, 288].map((turn) => (
          <ellipse key={turn} cy="-6" rx="4.600" ry="6.500" transform={`rotate(${turn})`} fill="#d63a50" stroke="#0b1033" strokeWidth="1.300" />
        ))}
        <circle r="2.500" fill="#8e1223" />
        <path d="M0 0l6-7" stroke="#f5c400" strokeWidth="2" strokeLinecap="round" />
      </g>
    </>
  );
}

/** Just the face in a circle, for the top of the chat window. */
export function KidFace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="20 52 76 76" className={`rounded-full bg-sun-soft ${className}`} aria-hidden="true">
      <Kid />
    </svg>
  );
}

/**
 * The chat button: Bunga waving with one hand and flying a wau with the other. The wau and the
 * waving arm are separate layers, so the browser can move them without redrawing the picture.
 */
export function WauKid() {
  return (
    <span aria-hidden="true" className="absolute inset-0">
      <svg viewBox="0 0 120 150" className={box}>
        <defs>
          <clipPath id="kid-window">
            <circle cx="60" cy="100" r="46" />
          </clipPath>
        </defs>
        <circle cx="60" cy="100" r="47" fill="#f8d3a6" stroke="#b4182d" strokeWidth="4" />
        <circle cx="60" cy="100" r="49.500" fill="none" stroke="#f5f6fa" strokeWidth="1.500" />
        <g clipPath="url(#kid-window)">
          <path d="M14 122c18-10 32-4 46-6s30-8 46 2v34H14Z" fill="#2f6b4f" opacity=".55" />
          <Kid />
        </g>
        {/* the arm holding the string */}
        <path d="M82 124c8-4 12-14 13-25" fill="none" stroke="#0b1033" strokeWidth="13" strokeLinecap="round" />
        <path d="M82 124c8-4 12-14 13-25" fill="none" stroke="#2a3f9e" strokeWidth="9" strokeLinecap="round" />
      </svg>

      {/* the waving arm, turning at the shoulder */}
      <svg viewBox="0 0 120 150" className={`${box} kid-wave`}>
        <path d="M34 125c-8-3-12-11-13-20" fill="none" stroke="#0b1033" strokeWidth="13" strokeLinecap="round" />
        <path d="M34 125c-8-3-12-11-13-20" fill="none" stroke="#2a3f9e" strokeWidth="9" strokeLinecap="round" />
        <circle cx="20" cy="97" r="6.500" fill="#c98a5e" stroke="#0b1033" strokeWidth="2" />
      </svg>

      {/* the wau bulan and its string, swinging from the hand */}
      <svg viewBox="0 0 120 150" className={`${box} kid-wau`}>
        <path d="M95 95Q98 70 84 42" fill="none" stroke="#f5f6fa" strokeWidth="3" />
        <path d="M95 95Q98 70 84 42" fill="none" stroke="#0b1033" strokeWidth="1.300" />
        <g transform="translate(80 20) rotate(-14)" strokeLinejoin="round" strokeLinecap="round">
          {/* a pale edge, so the wau stands out on the night sections and on photos */}
          <path d={`${WING}${TAIL}M0-33V30`} fill="#f5f6fa" stroke="#f5f6fa" strokeWidth="6" />
          <path d="M0-33V30" fill="none" stroke="#0b1033" strokeWidth="2.5" />
          <path d={TAIL} fill="#b4182d" stroke="#0b1033" strokeWidth="1.800" />
          <path d={WING} fill="#f5f6fa" stroke="#0b1033" strokeWidth="1.800" />
          {/* batik on the wings */}
          <path d="M0-20l6 8-6 8-6-8Z" fill="#b4182d" />
          <path d="M-15-17l5 5.500-5 5.500-5-5.500ZM15-17l5 5.500-5 5.500-5-5.500Z" fill="#2a3f9e" />
          <path d="M-27-13l3 2.500-3 2.500-3-2.500ZM27-13l3 2.500-3 2.500-3-2.500Z" fill="#b4182d" />
          <path d="M0 18l3 3.500-3 3.500-3-3.500Z" fill="#f5f6fa" />
          <circle cx="-10" cy="17.500" r="1.600" fill="#f5f6fa" />
          <circle cx="10" cy="17.500" r="1.600" fill="#f5f6fa" />
        </g>
      </svg>
      <svg viewBox="0 0 120 150" className={box}>
        <circle cx="95" cy="95" r="6.500" fill="#c98a5e" stroke="#0b1033" strokeWidth="2" />
      </svg>
    </span>
  );
}
