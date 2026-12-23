import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.title;

/** The picture people see when they share your link, drawn from your own words. */
export default function ShareImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#1a0f33", color: "#f9f7f1" }}>
      <div style={{ display: "flex", color: "#58ece4", fontSize: 34 }}>{`${site.jobTitle} · ${site.city}`}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 112, letterSpacing: -5 }}>{site.name}</div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 38, lineHeight: 1.3 }}>{site.headline}</div>
      </div>
    </div>,
    size,
  );
}
