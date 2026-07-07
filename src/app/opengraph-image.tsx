import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #0b1626 0%, #13253d 60%, #1a3554 100%)",
        color: "#faf7ef",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 34,
          fontWeight: 600,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 999,
            background: "#c28a1e",
            color: "#0b1626",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          AB
        </div>
        {SITE.name}
      </div>
      <div
        style={{
          marginTop: 40,
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span>Secure Savings.</span>
        <span style={{ color: "#dea52e" }}>Trusted Growth.</span>
      </div>
      <div style={{ marginTop: 28, fontSize: 30, color: "#adc5dd", maxWidth: 900 }}>
        {SITE.description}
      </div>
    </div>,
    size,
  );
}
