"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";
import { PROFILE_LINKS } from "@/data/portfolio";
import { MtfWatermark } from "./MtfWatermark";
import { Reveal } from "./Reveal";

export function ExperienceSection({
  content,
}: {
  content: PortfolioContent;
}) {
  const { experience } = content;
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleRow = (index: string) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="surface-midnight w-full relative overflow-x-clip text-[#f2f1ed] py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      {/* Subtle blueprint grid + MTF brand mark watermark (clipped separately so sticky works) */}
      <div
        aria-hidden="true"
        className="grid-drafting-dark absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <MtfWatermark
          tone="dark"
          className="block absolute -right-10 md:-right-6 -bottom-10 md:-bottom-16 lg:-bottom-24 w-[280px] sm:w-[400px] md:w-[560px] lg:w-[780px] h-auto"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left sticky editorial rail: heading + LinkedIn + education & honors */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div>
                <h2
                  id="experience-heading"
                  className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[#f2f1ed] text-[clamp(2.4rem,4.6vw,3.9rem)] text-balance"
                >
                  {experience.headingLead}{" "}
                  <span className="block font-editorial italic font-normal normal-case tracking-normal text-[#7cc4fa] mt-1">
                    {experience.headingAccent}
                  </span>
                </h2>

                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7cc4fa] hover:text-white border-b border-[#7cc4fa]/45 hover:border-white pb-1 transition-colors"
                >
                  <span>{experience.moreLinkedin}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            {/* Desktop credentials integrated cleanly in the sticky rail (no nested boxes) */}
            <div className="hidden lg:block mt-10">
              <Reveal delayMs={40}>
                <div className="pt-8 border-t border-white/15 space-y-9">
                  <div className="space-y-2">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7cc4fa]">
                      {experience.educationTitle}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#f2f1ed] leading-snug">
                      {experience.education.degree}
                    </h3>
                    <p className="font-editorial italic text-lg text-[#d7e8f5] leading-snug">
                      {experience.education.institution}
                    </p>
                    <p className="font-mono text-[11px] text-[#a8c4dc] tabular-nums">
                      {experience.education.period} · {experience.education.note}
                    </p>
                    <ul className="pt-2 space-y-1.5">
                      {experience.education.orgs.map((org) => (
                        <li
                          key={org}
                          className="text-xs leading-relaxed text-[#cfe0ee] flex items-start gap-2.5"
                        >
                          <span aria-hidden="true" className="text-[#4eb2f5] shrink-0">
                            —
                          </span>
                          <span>{org}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-7 border-t border-white/15 space-y-5">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7cc4fa]">
                      {experience.credentialsTitle}
                    </div>
                    <div className="space-y-5">
                      {experience.credentials.map((cred) => (
                        <div key={cred.title} className="space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a8c4dc]">
                            {cred.label}
                          </div>
                          <div className="font-display text-base font-bold text-[#f2f1ed] leading-snug">
                            {cred.title}
                          </div>
                          <div className="text-xs text-[#cfe0ee] leading-relaxed">
                            {cred.meta}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </aside>

          {/* Right chronological typographic ledger */}
          <div className="lg:col-span-8">
            <div className="border-t border-white/20 divide-y divide-white/15 border-b border-b-white/15">
              {experience.items.map((item, idx) => {
                const isExpanded = Boolean(expanded[item.index]);
                const visibleBullets = isExpanded
                  ? item.bullets
                  : item.bullets.slice(0, 2);

                return (
                  <Reveal key={item.index} delayMs={idx * 30}>
                    <article className="group py-8 md:py-10">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6">
                        <h3 className="font-display text-xl sm:text-[1.6rem] font-bold tracking-[-0.02em] leading-tight text-[#f2f1ed] group-hover:text-[#7cc4fa] transition-colors">
                          {item.company}
                        </h3>
                        <span className="font-mono text-[11px] font-semibold text-[#7cc4fa] tabular-nums shrink-0">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-1.5 text-base sm:text-lg leading-snug">
                        <span className="font-editorial italic text-[#e3eff8]">
                          {item.role.replace(/\s*·\s*/g, " · ")}
                        </span>
                        <span className="text-[#a8c4dc] text-xs font-mono tracking-[0.04em] ml-2">
                          · {item.location}
                        </span>
                      </p>

                      <ul className="mt-5 space-y-2.5 max-w-[66ch]">
                        {visibleBullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#d7e8f5]"
                          >
                            <span
                              aria-hidden="true"
                              className="text-[#4eb2f5] shrink-0 select-none mt-[1px]"
                            >
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="font-mono text-[11px] text-[#a8c4dc] leading-relaxed">
                          {item.tags.join("  ·  ")}
                        </p>

                        {item.bullets.length > 2 && (
                          <button
                            type="button"
                            onClick={() => toggleRow(item.index)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7cc4fa] hover:text-white cursor-pointer transition-colors self-start sm:self-auto shrink-0"
                          >
                            <span>
                              {isExpanded
                                ? experience.showLessPoints
                                : `${experience.showMorePoints} (${item.bullets.length - 2})`}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Mobile/Tablet credentials block beneath timeline */}
            <Reveal delayMs={40}>
              <div className="lg:hidden mt-12 pt-10 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-2.5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7cc4fa]">
                    {experience.educationTitle}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#f2f1ed] leading-snug">
                    {experience.education.degree}
                  </h3>
                  <p className="font-editorial italic text-lg text-[#d7e8f5]">
                    {experience.education.institution}
                  </p>
                  <p className="font-mono text-[11px] text-[#a8c4dc] tabular-nums">
                    {experience.education.period} · {experience.education.note}
                  </p>
                  <ul className="pt-2 space-y-1.5">
                    {experience.education.orgs.map((org) => (
                      <li
                        key={org}
                        className="text-xs leading-relaxed text-[#cfe0ee] flex items-start gap-2.5"
                      >
                        <span aria-hidden="true" className="text-[#4eb2f5] shrink-0">
                          —
                        </span>
                        <span>{org}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7cc4fa]">
                    {experience.credentialsTitle}
                  </div>
                  <div className="space-y-5">
                    {experience.credentials.map((cred) => (
                      <div key={cred.title} className="space-y-1">
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a8c4dc]">
                          {cred.label}
                        </div>
                        <div className="font-display text-base font-bold text-[#f2f1ed] leading-snug">
                          {cred.title}
                        </div>
                        <div className="text-xs text-[#cfe0ee] leading-relaxed">
                          {cred.meta}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
