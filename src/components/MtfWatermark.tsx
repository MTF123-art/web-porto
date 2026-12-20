const MTF_PRIMARY_PATH =
  "M3 48V16H10.5L17.5 31.5L24.5 16H32V48H26V28L19.5 41.5H15.5L9 28V48H3Z M38.5 25.5H44.5V48H38.5Z M49.5 25.5H55.5V48H49.5Z M49.5 33H61V38.5H49.5Z";
const MTF_ACCENT_PATH = "M35 16H61V22H35Z";

type WatermarkTone = "light" | "dark" | "sky";

const TONE_STYLES: Record<
  WatermarkTone,
  { primary: string; primaryOpacity: number; accent: string; accentOpacity: number }
> = {
  light: {
    primary: "#0b1623",
    primaryOpacity: 0.032,
    accent: "#1282d4",
    accentOpacity: 0.048,
  },
  dark: {
    primary: "#f2f1ed",
    primaryOpacity: 0.03,
    accent: "#4eb2f5",
    accentOpacity: 0.05,
  },
  sky: {
    primary: "#ffffff",
    primaryOpacity: 0.048,
    accent: "#ffffff",
    accentOpacity: 0.06,
  },
};

export function MtfWatermark({
  tone,
  className,
  monochrome = false,
  opacity,
}: {
  tone: WatermarkTone;
  className: string;
  monochrome?: boolean;
  opacity?: number;
}) {
  const palette = TONE_STYLES[tone];
  const primaryOpacity = opacity ?? palette.primaryOpacity;
  const accentOpacity = opacity ?? palette.accentOpacity;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d={MTF_PRIMARY_PATH}
        fill={palette.primary}
        fillOpacity={primaryOpacity}
      />
      <path
        d={MTF_ACCENT_PATH}
        fill={monochrome ? palette.primary : palette.accent}
        fillOpacity={monochrome ? primaryOpacity : accentOpacity}
      />
    </svg>
  );
}
