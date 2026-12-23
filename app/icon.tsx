import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The browser tab icon, drawn from your initials. */
export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 12, background: "#1a0f33", color: "#58ece4", fontSize: 32, fontWeight: 800 }}>{site.initials}</div>,
    size,
  );
}
