import { ImageResponse } from "next/og";

// Square PNG logo for search engines (Google does not use SVG logos in structured data).
// Same drawing as public/brand/ankur-mark.svg. Built once at build time.
export const dynamic = "force-static";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240"><path d="M96 44 C84 24 64 17 47 23 C57 41 80 49 96 44 Z" fill="#b8913f"/><path d="M104 44 C112 22 131 11 153 13 C147 34 125 48 104 44 Z" fill="#b8913f"/><path d="M100 106 C113 94 113 80 100 72 C87 64 85 54 96 44 M100 106 C87 94 87 80 100 72 C113 64 115 54 104 44" fill="none" stroke="#b8913f" stroke-width="6.5" stroke-linecap="round"/><path d="M100 121 C104 121 106 125 108 130 L146 222 C148 228 145 232 139 232 L61 232 C55 232 52 228 54 222 L92 130 C94 125 96 121 100 121 Z" fill="#13234a"/><g fill="none" stroke="#fcf8f1" stroke-width="4"><circle cx="100" cy="201" r="24"/><ellipse cx="100" cy="201" rx="10" ry="24"/><line x1="56" y1="201" x2="144" y2="201"/></g><circle cx="100" cy="116" r="14" fill="#b8913f" opacity="0.22"/><circle cx="100" cy="116" r="7.5" fill="#b8913f"/></svg>`;

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fcf8f1" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`} width={350} height={420} alt="" />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
