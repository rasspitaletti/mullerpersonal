import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#f7f7f6 0%,#e6e6e4 100%)", color: "#121212", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg viewBox="0 0 57 48" width="86" height="72">
            <path d="M3 44 L15.5 4 L28 44 L28 4 L41 30 L54 4 L54 44" fill="none" stroke="#121212" strokeWidth="5" strokeLinejoin="miter" strokeMiterlimit="4" />
            <path d="M6.5 31 H24.5" stroke="#7FA61E" strokeWidth="5" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 2 }}>ARTHUR MULLER</div>
            <div style={{ fontSize: 15, letterSpacing: 6, color: "#646464" }}>PERSONAL TRAINER</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>
          <div>Transforme seu corpo.</div>
          <div style={{ display: "flex" }}>Supere<span style={{ color: "#5f8212", marginLeft: 24 }}>limites.</span></div>
        </div>
        <div style={{ fontSize: 22, color: "#646464" }}>{`${site.cref} · Presencial e consultoria online`}</div>
      </div>
    ),
    size,
  );
}
