import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { LANGS, isLang } from "@/data/portfolio";
import { SITE_LOCALIZED, SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const localized = SITE_LOCALIZED[lang];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: localized.title,
      template: `%s | ${SITE_NAME}`,
    },
    description: localized.description,
    keywords: [
      "Ahmad Muqtafi",
      "Full Stack Developer",
      "Backend Developer",
      "Mobile Developer",
      "Laravel Developer",
      "Flutter Developer",
      "IoT Developer",
      "ESP32",
      "Sumenep",
      "Madura",
      "Jawa Timur",
      "Indonesia",
      "Portfolio",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "portfolio",
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        id: "/id",
        "x-default": "/en",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: localized.title,
      description: localized.description,
      url: `${SITE_URL}/${lang}`,
      siteName: SITE_NAME,
      type: "website",
      locale: localized.ogLocale,
      alternateLocale: lang === "en" ? "id_ID" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: localized.title,
      description: localized.description,
    },
    verification: {
      google:
        process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
        "znBsPppJxUnCEIcq5JsEHCYlKpF89eBjvDDsWpxuAQY",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html
      lang={SITE_LOCALIZED[lang].htmlLang}
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <JsonLd lang={lang} />
        {children}
      </body>
    </html>
  );
}
