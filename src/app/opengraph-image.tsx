import { ImageResponse } from "next/og";

export const alt = "Rantau UK — Far from home, close at heart. Festival Rantau 2027, 12–13 June. Demo content, fictional organisation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b1033",
          color: "#f5f6fa",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "serif",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: "#f5c400", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width="96" height="100" viewBox="0 0 100 104">
              <path d="M50 2c5 6.5 7 13.5 0 22-7-8.5-5-15.5 0-22Z" fill="#f5f6fa" />
              <path d="M50 25.5C37 20.5 17 18.5 2 30.5c11.5 3 20.5 9.5 30 13.8 6.6 3 12.6 2.6 18-.6 5.4 3.2 11.4 3.6 18 .6 9.5-4.3 18.5-10.8 30-13.8-15-12-35-10-48-5Z" fill="#b4182d" />
              <path d="M50 26.5 59.5 36 50 45.5 40.5 36Z" fill="#f5c400" />
              <path d="M50 31.5 54.5 36 50 40.5 45.5 36Z" fill="#f5f6fa" />
              <path d="M50 47c-4 7.5-5.5 15-4 22.5h8c1.5-7.5 0-15-4-22.5Z" fill="#f5c400" />
              <path d="M13 69c9 27 65 27 74 0-12.5 14-61.5 14-74 0Z" fill="#f5f6fa" />
            </svg>
            <div style={{ display: "flex", fontSize: 56, fontWeight: 700 }}>
              Rantau&nbsp;<span style={{ color: "#f5c400" }}>UK</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, lineHeight: 1.02, fontWeight: 700 }}>Far from home,</div>
            <div style={{ fontSize: 84, lineHeight: 1.02, fontStyle: "italic", color: "#f5c400" }}>close at heart.</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, fontFamily: "sans-serif" }}>
            <span>Festival Rantau 2027 · 12–13 June · London</span>
            <span style={{ background: "#f5c400", color: "#0b1033", padding: "8px 18px", borderRadius: 999, fontSize: 22, fontWeight: 700 }}>
              Demo content — fictional organisation
            </span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
