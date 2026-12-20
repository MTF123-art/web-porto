"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { PROFILE_LINKS } from "@/data/portfolio";
import { useLanguage } from "./LanguageContext";

export function HeroSection() {
  const { lang, content, handleDownloadCv } = useLanguage();
  const { meta } = content;

  return (
    <section
      id="top"
      className="surface-bone w-full relative overflow-hidden border-b-2 border-[#0b1623]"
    >
      {/* Ultra-fine blueprint drafting grid */}
      <div
        aria-hidden="true"
        className="grid-drafting-light absolute inset-0 pointer-events-none z-0"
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

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pt-24 md:pt-28 pb-0">
        {/* Top editorial metadata strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 md:pb-8 border-b border-[#0b1623]/20 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]">
          <div className="flex items-center gap-3 text-[#0b1623]">
            <span className="h-2 w-2 bg-[#1282d4] inline-block shrink-0" />
            <span>{meta.availabilityBadge}</span>
          </div>
          <div className="flex items-center gap-4 text-[#465463]">
            <span>{meta.locationValue}</span>
            <span className="hidden sm:inline text-[#0d66a8]">
              {"// "}
              {meta.coords}
            </span>
          </div>
        </div>

        {/* Monumental poster typography */}
        <div className="py-10 md:py-14 lg:py-16">
          <div className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#0d66a8] mb-4">
            {meta.dossierTitle} {"//"} {meta.dossierTag} — {meta.roleLabel}
          </div>

          <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.96] text-[#0b1623] text-[clamp(3.3rem,11.8vw,9.6rem)]">
            <span>{meta.firstName}</span>{" "}
            <span className="relative inline-block text-[#0b1623] pb-3 md:pb-4">
              {meta.lastName}
              <span
                aria-hidden="true"
                className="block absolute left-0 bottom-0 h-2 md:h-3 w-full bg-[#1282d4]"
              />
            </span>
          </h1>

          {/* Asymmetric editorial sub-grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mt-8 md:mt-12">
            <div className="lg:col-span-7">
              <p className="font-editorial italic text-[clamp(1.85rem,3.6vw,3.1rem)] leading-[1.08] text-[#0b1623]">
                {lang === "en" ? (
                  <>
                    Engineering{" "}
                    <span className="text-[#1282d4]">dependable systems</span>{" "}
                    for schools, government &amp; growing businesses.
                  </>
                ) : (
                  <>
                    Merancang{" "}
                    <span className="text-[#1282d4]">sistem yang tangguh</span>{" "}
                    untuk sekolah, instansi &amp; bisnis yang bertumbuh.
                  </>
                )}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 lg:pl-6 lg:border-l border-[#0b1623]/25">
              <p className="text-sm leading-relaxed text-[#384654]">
                {meta.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#0b1623] hover:bg-[#0d66a8] text-[#f2f1ed] font-mono text-[10px] font-bold uppercase tracking-[0.22em] px-5 py-3.5 transition-colors plate-shadow-sky"
                >
                  <span>{meta.primaryCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="inline-flex items-center gap-2 border border-[#0b1623] bg-white hover:bg-[#dcebf7] text-[#0b1623] font-mono text-[10px] font-bold uppercase tracking-[0.22em] px-4 py-3.5 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#0d66a8]" />
                  <span>{meta.secondaryCta}</span>
                </button>
              </div>

              <div>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0d66a8] hover:text-[#0b1623] border-b border-[#0d66a8]/60 hover:border-[#0b1623] pb-0.5 transition-colors"
                >
                  <span>{meta.exploreLink}</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom ruled 4-cell architectural spec bar */}
        <div className="border-t border-[#0b1623] grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#0b1623]/20 -mx-5 sm:-mx-8 md:-mx-12">
          {meta.dossierStats.map((stat, idx) => (
            <div
              key={stat.label}
              className="px-5 sm:px-8 py-5 md:py-6 flex flex-col justify-between bg-[#f2f1ed]/80"
            >
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#0d66a8]">
                0{idx + 1} · {lang === "en" ? "SPEC" : "SPEK"}
              </span>
              <div className="mt-2">
                <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0b1623] leading-none">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#465463] mt-1.5">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet bottom utility strip */}
        <div className="border-t border-[#0b1623]/20 -mx-5 sm:-mx-8 md:-mx-12 px-5 sm:px-8 md:px-12 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#384654] bg-[#eae8e2]/60">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${PROFILE_LINKS.email}`}
              className="hover:text-[#1282d4] transition-colors"
            >
              {PROFILE_LINKS.email}
            </a>
            <a
              href={PROFILE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1282d4] transition-colors"
            >
              WhatsApp ↗
            </a>
            <a
              href={PROFILE_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1282d4] transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
          <a
            href="#projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#0b1623] font-bold hover:text-[#1282d4] transition-colors"
          >
            <span>{lang === "en" ? "SCROLL" : "GULIR"}</span>
            <ArrowDown className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
