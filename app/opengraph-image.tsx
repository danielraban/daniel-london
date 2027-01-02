import { ImageResponse } from "next/og";

export const alt = "Daniel Raban — Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      >
        <div style={{ fontSize: 26, color: "#a1a1aa", letterSpacing: 6 }}>
          DANIEL.LONDON
        </div>
        <div
          style={{
            fontSize: 104,
            marginTop: 28,
            color: "#f4f4f5",
            letterSpacing: 8,
          }}
        >
          DANIEL RABAN
        </div>
        <div
          style={{
            fontSize: 32,
            marginTop: 28,
            color: "#d4d4d8",
            letterSpacing: 6,
          }}
        >
          SENIOR SOFTWARE ENGINEER
        </div>
      </div>
    ),
    { ...size },
  );
}
