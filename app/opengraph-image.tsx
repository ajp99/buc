import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.brand.name.en;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded link preview (WhatsApp, Facebook). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#EEF2FF", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 9999, background: "#FEF9C3" }} />
        <div style={{ position: "absolute", right: 140, bottom: -160, width: 380, height: 380, borderRadius: 9999, background: "#CCFBF1" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 110, height: 110, borderRadius: 32, background: "#4F46E5", color: "white", fontSize: 48, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: "8px solid #FACC15" }}>
              {site.brand.monogram}
            </div>
            <div style={{ fontSize: 60, fontWeight: 700, color: "#1E1B4B" }}>{site.brand.name.en}</div>
          </div>
          <div style={{ fontSize: 44, color: "#4F46E5", fontWeight: 700 }}>{site.hero.title.en}</div>
          <div style={{ fontSize: 32, color: "#5B5B76", maxWidth: 900 }}>Std 5–10 · Small batches · Free demo class</div>
        </div>
      </div>
    ),
    size,
  );
}
