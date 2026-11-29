import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Modern Architects — architecture, interiors and construction in Bareilly";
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
          position: "relative",
          overflow: "hidden",
          background: "#161616",
          color: "#f7f5f1",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", opacity: 0.22 }}>
          {[0, 1, 2, 3, 4, 5, 6].map((column) => (
            <div key={column} style={{ width: 171, borderLeft: "1px solid #b8936a" }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 246, display: "flex", borderTop: "1px solid #b8936a" }}>
          <div style={{ width: 185, borderRight: "1px solid #b8936a" }} />
          <div style={{ width: 150, height: 164, marginTop: 82, border: "1px solid #b8936a", borderBottom: "0" }} />
          <div style={{ width: 240, height: 206, marginTop: 40, border: "1px solid #b8936a", borderBottom: "0" }} />
          <div style={{ width: 160, height: 124, marginTop: 122, border: "1px solid #b8936a", borderBottom: "0" }} />
          <div style={{ width: 240, height: 182, marginTop: 64, border: "1px solid #b8936a", borderBottom: "0" }} />
        </div>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "58px 66px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21, letterSpacing: 2, color: "#e4c49e" }}>
            <div style={{ width: 26, height: 26, border: "1px solid #e4c49e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>M</div>
            MODERN ARCHITECTS
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 112, fontSize: 76, fontWeight: 500, lineHeight: 0.98, letterSpacing: -4 }}>
            <span>Architecture shaped</span>
            <span style={{ color: "#e4c49e" }}>around real life.</span>
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 25, color: "#d8d3cb" }}>
            Architecture · Interiors · Construction · Bareilly, Uttar Pradesh
          </div>
        </div>
      </div>
    ),
    size,
  );
}
