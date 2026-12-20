import type { MetadataRoute } from "next";
import { LANGS } from "@/data/portfolio";
import { SITE_LAST_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: {
        en: `${SITE_URL}/en`,
        id: `${SITE_URL}/id`,
      },
    },
  }));
}
