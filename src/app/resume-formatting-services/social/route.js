import { ImageResponse } from "next/og";
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "linear-gradient(120deg,#092635,#0b454f)",
        color: "white",
        borderBottom: "16px solid #ff8036",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 36,
          letterSpacing: 4,
          color: "#a1e5dd",
        }}
      >
        COMPUTYNE
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 82,
          letterSpacing: -3,
          lineHeight: 1.1,
        }}
      >
        Resume formatting for recruitment teams
      </div>
      <div style={{ display: "flex", fontSize: 37, color: "#c3f1ed" }}>
        Branded CVs and human review of AI-parsed data
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
