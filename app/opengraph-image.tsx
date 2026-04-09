import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at top left, rgba(34,211,238,0.25), transparent 24%), linear-gradient(135deg, #020617 0%, #07111f 100%)",
          color: "white",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "32px",
            padding: "48px",
            background: "rgba(15, 23, 42, 0.72)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              fontSize: "24px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "rgb(165, 243, 252)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "20px",
                background: "rgba(34,211,238,0.15)",
                border: "1px solid rgba(34,211,238,0.35)",
                color: "rgb(165, 243, 252)",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              MA
            </div>
            ScaleAxis
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05 }}>
              Meta Ads that drive qualified leads and scalable growth.
            </div>
            <div style={{ fontSize: "28px", lineHeight: 1.45, color: "#cbd5e1" }}>
              Premium Facebook and Instagram ad systems built for service businesses.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "18px",
              color: "#a5f3fc",
              fontSize: "22px",
            }}
          >
            <span>Lead Generation</span>
            <span>•</span>
            <span>Landing Pages</span>
            <span>•</span>
            <span>Retargeting</span>
          </div>
        </div>
      </div>
    ),
    size
  );
}
