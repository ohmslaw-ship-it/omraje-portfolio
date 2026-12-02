import { ImageResponse } from "next/og";
import { site } from "@/content/site";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "88px 96px",
          background: "#050505",
          color: "#f4f4f5",
        }}
      >
        <div style={{ display: "flex", fontSize: 112, letterSpacing: "-0.04em", lineHeight: 1 }}>
          {site.name}
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 44, color: "#a1a1aa", letterSpacing: "-0.01em" }}>
          {site.role}
        </div>
        <div style={{ display: "flex", marginTop: 64, width: 120, height: 2, background: "#3f3f46" }} />
      </div>
    ),
    size
  );
}