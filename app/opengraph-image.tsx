import { ImageResponse } from "next/og";
import { profile } from "@/app/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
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
          justifyContent: "space-between",
          padding: 80,
          background: "#fdf6ec",
          color: "#1f4d36",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#5e574f" }}>
          {profile.name}, {profile.role.toLowerCase()}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          {profile.headline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#2a2622" }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, background: "#d9622b" }} />
          {profile.availability}
        </div>
      </div>
    ),
    size,
  );
}
