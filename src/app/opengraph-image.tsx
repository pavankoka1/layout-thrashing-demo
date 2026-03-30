import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Layout Thrashing — browser rendering & reflow guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0f0f14",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #2a1f4a 0%, transparent 55%)",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 48,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              color: "#c4b5fd",
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Layout Thrashing
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(226, 232, 240, 0.9)",
              maxWidth: 880,
            }}
          >
            Reflow, forced synchronous layout & batching — interactive guide
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
