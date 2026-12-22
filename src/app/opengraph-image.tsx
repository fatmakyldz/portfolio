import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Fatma Karakuş — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#5e5e5e" }}>Istanbul · open to U.S. relocation</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, color: "#141414", lineHeight: 1 }}>Fatma Karakuş</div>
          <div style={{ fontSize: 104, color: "#7a1f2b", lineHeight: 1.05 }}>Software Engineer</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#141414", borderTop: "2px solid #141414", paddingTop: 24 }}>C# / .NET · Backend · Distributed deep learning · Applied AI</div>
      </div>
    ),
    size,
  );
}
