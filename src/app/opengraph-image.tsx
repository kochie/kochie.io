import { ImageResponse } from "next/og";

export const alt = "Kochie Engineering / Studio — A studio of one. Melbourne.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4EDD9",
          color: "#1F2933",
          padding: "72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: "monospace", fontSize: 22, color: "#3D6B5C", letterSpacing: 2 }}>
          KOCHIE ENGINEERING / STUDIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 100, fontWeight: 600, lineHeight: 1, letterSpacing: -2 }}>A studio of one.</div>
          <div style={{ fontSize: 60, fontStyle: "italic", color: "#3D6B5C", marginTop: 12 }}>Melbourne.</div>
        </div>
        <div style={{ fontSize: 22, color: "#3D4754", maxWidth: 920 }}>
          Rob Koch builds small, sharp software and writes about how it gets made.
        </div>
      </div>
    ),
    size,
  );
}
