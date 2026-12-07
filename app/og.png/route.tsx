import { ImageResponse } from "next/og";

// Link-preview image (1200 x 630) for every page; lib/seo.ts points to it.
// A plain route rather than the opengraph-image file convention, which only reaches the root segment here
// (the layout lives under [lang]). Built once at build time. Same wordmark treatment as components/Logo.tsx.
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#10241c",
          color: "#faf7f0",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 10 }}>
          <span style={{ fontWeight: 700 }}>ANKUR</span>
          <span style={{ marginLeft: 20, opacity: 0.8 }}>WORLDWIDE</span>
        </div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, maxWidth: 900 }}>
          From one shop counter to the world.
        </div>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#e59b4c" }}>
          INCENSE STICKS · DHOOP · EXPORTED FROM GUJARAT, INDIA
        </div>
      </div>
    ),
    size,
  );
}
