import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, full-stack developer in ${site.location.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated at build time with the default font.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F6F4EF",
          color: "#151514",
          padding: "80px 88px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 900 }}>
            {site.headline}
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 28, color: "#6B6861" }}>
            React · Node.js · Next.js · TypeScript
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 96, background: "#2A3BD4" }} />
      </div>
    ),
    size,
  );
}
