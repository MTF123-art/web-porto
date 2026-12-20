import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { LanguageProvider } from "@/components/LanguageContext";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Ahmad Muqtafi — Full Stack & Mobile Developer",
  description:
    "Engineering monograph & portfolio of Ahmad Muqtafi, a Full Stack & Mobile Developer from Sumenep, East Java. Laravel, REST APIs, IoT integration, and Flutter. 1st Place AID Sumenep 2025.",
  keywords: [
    "Ahmad Muqtafi",
    "Full Stack Developer",
    "Backend Developer",
    "Mobile Developer",
    "Laravel Developer",
    "Flutter Developer",
    "IoT Integration",
    "Sumenep",
    "Indonesia",
    "Portfolio",
  ],
  openGraph: {
    title: "Ahmad Muqtafi — Full Stack & Mobile Developer",
    description:
      "Production web platforms, Laravel backends, IoT integrations, and Flutter mobile apps built for schools, government, SMEs, and national bootcamps.",
    type: "website",
    locale: "en_US",
    alternateLocale: "id_ID",
  },
  verification: {
    google: "JnA3IicwreHojA4yDDLlEcIvBBe_s2gXsUe36iCs590",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
