import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Anirban Panda — Product Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0b",
          backgroundImage:
            "linear-gradient(to right, rgba(242,243,239,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,243,239,0.07) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          padding: "64px 72px",
          color: "#f2f3ef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#a3a59f",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 52,
                height: 52,
                backgroundColor: "#1f2bff",
                color: "#ffffff",
                fontWeight: 800,
                fontSize: 30,
              }}
            >
              A
            </div>
            <span style={{ color: "#f2f3ef" }}>Anirban Panda</span>
          </div>
          <span style={{ color: "#d7ff3f" }}>Product Manager · 2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
            }}
          >
            <span>I work in the problem.</span>
            <span style={{ color: "#5b6bff" }}>I ship the solution.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#b9bbb4",
              maxWidth: 900,
            }}
          >
            Case studies on AI products, safety-first platforms and enterprise
            automation — with the receipts.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(242,243,239,0.2)",
            paddingTop: 24,
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#8d9089",
          }}
        >
          <span style={{ color: "#f2f3ef" }}>
            NiveshLens · Margsutra · Enterprise automation
          </span>
          <span>{site.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
