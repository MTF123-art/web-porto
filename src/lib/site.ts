import type { Lang } from "@/data/portfolio";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ahmadmuqtafi.netlify.app"
).replace(/\/$/, "");

export const SITE_NAME = "Ahmad Muqtafi";
export const SITE_SHORT_NAME = "muqtafi.";
export const SITE_TITLE = "Ahmad Muqtafi — Full Stack & Mobile Developer";
export const SITE_DESCRIPTION =
  "Portfolio of Ahmad Muqtafi, a Full Stack & Mobile Developer from Sumenep, East Java, Indonesia. Experienced in Laravel, Filament, Livewire, REST APIs, IoT (ESP32), and Flutter. 1st Place Anugerah Inovasi Daerah (AID) Sumenep 2025.";

export const SITE_LOCALIZED: Record<
  Lang,
  { title: string; description: string; ogLocale: string; htmlLang: string }
> = {
  en: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    ogLocale: "en_US",
    htmlLang: "en",
  },
  id: {
    title: "Ahmad Muqtafi — Full Stack & Mobile Developer",
    description:
      "Portfolio Ahmad Muqtafi, Full Stack & Mobile Developer dari Sumenep, Jawa Timur. Berpengalaman di Laravel, Filament, Livewire, REST API, IoT (ESP32), dan Flutter. Juara 1 Anugerah Inovasi Daerah (AID) Sumenep 2025.",
    ogLocale: "id_ID",
    htmlLang: "id",
  },
};

export const SITE_LAST_UPDATED = new Date("2026-12-20");
