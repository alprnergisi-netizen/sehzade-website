import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Şehzade Kebab & Bakehouse — Authentic Turkish Food in Melbourne";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: "linear-gradient(135deg, #1a1a1a 0%, #8B3A3A 50%, #1a1a1a 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          textAlign: "center",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          color: "white",
          fontFamily: "system-ui",
        }}
      >
        <div style={{ fontSize: "72px", fontWeight: "bold", marginBottom: "20px" }}>
          Şehzade
        </div>
        <div style={{ fontSize: "48px", color: "#8B6914" }}>
          Kebab & Bakehouse
        </div>
        <div style={{ fontSize: "32px", marginTop: "20px", color: "#ffffff99" }}>
          Authentic Turkish Food · Campbellfield, Melbourne
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
