"use client";

import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { Lang, PortfolioContent } from "@/data/portfolio";
import { PROFILE_LINKS } from "@/data/portfolio";
import { MtfWatermark } from "./MtfWatermark";

export function HeroSection({
  lang,
  content,
}: {
  lang: Lang;
  content: PortfolioContent;
}) {
  const { meta } = content;
  const cvUrl = PROFILE_LINKS.cvPdfUrl[lang];
  const cvFileName =
    lang === "en" ? "AhmadMuqtafi_CV_ENG.pdf" : "AhmadMuqtafi_CV_ID.pdf";

  return (
    <section
      id="top"
      className="surface-bone w-full relative overflow-hidden border-b-2 border-[#0b1623] md:min-h-[88svh] flex flex-col"
    >
      {/* Ultra-fine blueprint drafting grid */}
      <div
        aria-hidden="true"
        className="grid-drafting-light absolute inset-0 pointer-events-none z-0"
      />

      {/* Subtle monochrome MTF brand mark watermark on right edge */}
      <MtfWatermark
        tone="light"
        monochrome
        opacity={0.07}
        className="block absolute -right-10 sm:-right-16 md:-right-20 top-1/2 -translate-y-1/2 w-[260px] sm:w-[380px] md:w-[540px] lg:w-[720px] h-auto z-0"
      />

      {/* Corner architectural registration crosshairs */}
      <span
        aria-hidden="true"
        className="hidden md:block absolute top-24 left-6 font-mono text-sm text-[#1282d4]/60 select-none z-10"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden md:block absolute top-24 right-6 font-mono text-sm text-[#1282d4]/60 select-none z-10"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden md:block absolute bottom-8 left-6 font-mono text-sm text-[#1282d4]/60 select-none z-10"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden md:block absolute bottom-8 right-6 font-mono text-sm text-[#1282d4]/60 select-none z-10"
      >
        +
      </span>

      <div className="relative z-10 w-full flex-1 flex flex-col max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pt-20 sm:pt-24 md:pt-28 pb-10 sm:pb-12 md:pb-16 lg:pb-20">
        {/* Top editorial metadata line — concise single line on mobile */}
        <div className="flex items-center justify-between gap-3 text-[10px] font-mono font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em]">
          <div className="flex items-center gap-2 text-[#0b1623] min-w-0">
            <span className="h-1.5 w-1.5 bg-[#1282d4] inline-block shrink-0" />
            <span className="truncate">{meta.availabilityBadge}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[#465463] shrink-0">
            <span>{meta.locationValue}</span>
            <span className="hidden md:inline text-[#0d66a8] tabular-nums">
              {meta.coords}
            </span>
          </div>
        </div>

        {/* Monumental poster typography */}
        <div className="flex-1 flex flex-col justify-center py-7 sm:py-10 md:py-14 lg:py-16">
          <div className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#0d66a8] mb-3.5 sm:mb-5">
            <span className="hidden sm:inline">
              {meta.dossierTitle} {"//"} {meta.dossierTag} —{" "}
            </span>
            {meta.roleLabel}
          </div>

          <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[#0b1623] text-[clamp(2.85rem,11.6vw,9.8rem)] text-balance">
            <span>{meta.firstName}</span>{" "}
            <span className="relative inline-block text-[#0b1623] pb-3 sm:pb-4 md:pb-5">
              {meta.lastName}
              <span
                aria-hidden="true"
                className="block absolute left-0 bottom-0 h-[4px] sm:h-[5px] md:h-[6px] w-full bg-[#1282d4]"
              />
            </span>
          </h1>

          {/* Asymmetric editorial sub-grid anchored by a single calm rule */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mt-7 sm:mt-10 md:mt-14 pt-6 sm:pt-8 md:pt-10 border-t border-[#0b1623]/18">
            <div className="lg:col-span-7">
              <p className="font-editorial italic text-[clamp(1.5rem,3.6vw,3.1rem)] leading-[1.15] sm:leading-[1.08] text-[#0b1623]">
                {meta.heroHeadlineLead}{" "}
                <span className="text-[#1282d4]">{meta.heroHeadlineAccent}</span>{" "}
                {meta.heroHeadlineTail}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 lg:pl-6 lg:border-l border-[#0b1623]/25">
              <p className="text-[13px] sm:text-sm leading-relaxed text-[#384654]">
                {meta.heroSummary}
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0b1623] hover:bg-[#0d66a8] text-[#f2f1ed] font-mono text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] px-3 sm:px-5 py-3 sm:py-3.5 transition-colors shadow-[4px_4px_0_0_#1282d4] sm:plate-shadow-sky whitespace-nowrap"
                >
                  <span>{meta.primaryCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>

                <a
                  href={cvUrl}
                  download={cvFileName}
                  className="inline-flex items-center justify-center gap-2 border border-[#0b1623] bg-white hover:bg-[#dcebf7] text-[#0b1623] font-mono text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] px-3 sm:px-4 py-3 sm:py-3.5 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-[#0d66a8] shrink-0" />
                  <span>{meta.secondaryCta}</span>
                </a>
              </div>

              <div>
                <a
                  href={`/${lang}#projects`}
                  className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0d66a8] hover:text-[#0b1623] border-b border-[#0d66a8]/60 hover:border-[#0b1623] pb-0.5 transition-colors"
                >
                  <span>{meta.exploreLink}</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
