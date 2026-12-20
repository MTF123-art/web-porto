import { ImageResponse } from "next/og";
import { isLang } from "@/data/portfolio";

export const alt = "Ahmad Muqtafi — Full Stack & Mobile Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isId = isLang(lang) && lang === "id";
  const locationLabel = isId ? "Sumenep, Jawa Timur · ID" : "Sumenep, East Java · ID";
  const awardLabel = isId ? "Juara 1 AID Sumenep 2025" : "1st Place AID Sumenep 2025";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b1623",
          color: "#f2f1ed",
          padding: "64px 72px",
          borderTop: "14px solid #1282d4",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#7cc4fa",
          }}
        >
          <span>muqtafi.</span>
          <span>{locationLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#f2f1ed",
            }}
          >
            AHMAD MUQTAFI
          </div>
          <div
            style={{
              width: 340,
              height: 8,
              backgroundColor: "#1282d4",
            }}
          />
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#dcebf7",
              marginTop: 8,
            }}
          >
            Full Stack &amp; Mobile Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: 28,
            fontSize: 20,
            color: "#cbd5e1",
          }}
        >
          <span>Laravel · Filament · Livewire · Flutter · ESP32 IoT</span>
          <span style={{ color: "#7cc4fa", fontWeight: 700 }}>
            {awardLabel}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
