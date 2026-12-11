import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Rantau UK — Far from home, close at heart. Festival Rantau 2027, 12–13 June. Demo content, fictional organisation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const art = await readFile(join(process.cwd(), "public/art/logo-badge.svg"), "base64");
  const badge = `data:image/svg+xml;base64,${art}`;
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
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into the card image */}
            <img src={badge} width={150} height={150} />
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
