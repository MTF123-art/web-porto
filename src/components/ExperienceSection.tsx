"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { PROFILE_LINKS } from "@/data/portfolio";
import { useLanguage } from "./LanguageContext";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  const { lang, content } = useLanguage();
  const { experience } = content;
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleRow = (index: string) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section
      id="experience"
      className="surface-midnight w-full relative overflow-hidden text-[#f2f1ed] py-20 md:py-28"
    >
      {/* Subtle blueprint grid on dark midnight navy */}
      <div
        aria-hidden="true"
        className="grid-drafting-dark absolute inset-0 pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-white/20">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#4eb2f5] mb-3">
                02 {"//"} {experience.eyebrow}
              </div>
              <h2
                aria-label={lang === "en" ? "EXPERIENCE ledger." : "RIWAYAT kerja."}
                className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.9] text-[#f2f1ed] text-[clamp(2.6rem,6vw,5rem)]"
              >
                {lang === "en" ? (
                  <>
                    EXPERIENCE{" "}
                    <span className="font-editorial italic font-normal normal-case tracking-normal text-[#4eb2f5]">
                      ledger.
                    </span>
                  </>
                ) : (
                  <>
                    RIWAYAT{" "}
                    <span className="font-editorial italic font-normal normal-case tracking-normal text-[#4eb2f5]">
                      kerja.
                    </span>
                  </>
                )}
              </h2>
            </div>

            <a
              href={PROFILE_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#4eb2f5] hover:text-white border-b border-[#4eb2f5]/50 pb-1 transition-colors self-start sm:self-auto"
            >
              <span>{experience.moreLinkedin}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>

        {/* Ruled horizontal ledger rows */}
        <div className="divide-y divide-white/15 border-b border-white/15">
          {experience.items.map((item, idx) => (
            <Reveal key={item.index} delayMs={idx * 35}>
              <article className="group py-9 md:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#4eb2f5] pt-1 shrink-0">
                    {item.index}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7cc4fa] mb-1.5">
                      {item.period}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight leading-tight text-[#f2f1ed] group-hover:text-[#4eb2f5] transition-colors">
                      {item.company}
                    </h3>
                    <p className="font-editorial italic text-lg text-slate-300 mt-1">
                      {item.role}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400 mt-1">
                      {item.location}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <ul className="space-y-2.5">
                    {(expanded[item.index]
                      ? item.bullets
                      : item.bullets.slice(0, 2)
                    ).map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="border-l border-[#4eb2f5]/45 pl-4 text-sm leading-relaxed text-slate-200 group-hover:border-[#4eb2f5] transition-colors"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {item.bullets.length > 2 && (
                    <button
                      type="button"
                      onClick={() => toggleRow(item.index)}
                      aria-expanded={Boolean(expanded[item.index])}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#7cc4fa] hover:text-white cursor-pointer transition-colors pt-1"
                    >
                      <span>
                        {expanded[item.index]
                          ? experience.showLessPoints
                          : `${experience.showMorePoints} (${item.bullets.length - 2})`}
                      </span>
                      {expanded[item.index] ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                <div className="lg:col-span-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9px] font-semibold uppercase tracking-widest border border-white/25 text-slate-300 px-2 py-1 hover:border-[#4eb2f5] hover:text-[#4eb2f5] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom 2-column ruled strip: Education + Awards & Certifications */}
        <Reveal delayMs={60}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="md:col-span-6 p-6 md:p-8 space-y-3">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#4eb2f5]">
                {experience.educationTitle}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#f2f1ed]">
                {experience.education.degree}
              </h3>
              <p className="font-editorial italic text-xl text-slate-300">
                {experience.education.institution}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                {experience.education.period} · {experience.education.note}
              </p>
              <ul className="pt-3 space-y-1.5">
                {experience.education.orgs.map((org) => (
                  <li
                    key={org}
                    className="text-xs sm:text-sm text-slate-300 border-l-2 border-[#4eb2f5] pl-3"
                  >
                    {org}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-6 p-6 md:p-8 space-y-6">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#4eb2f5]">
                {experience.credentialsTitle}
              </div>
              <div className="space-y-5 divide-y divide-white/15">
                {experience.credentials.map((cred) => (
                  <div key={cred.title} className="pt-5 first:pt-0">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-[#7cc4fa]">
                      {cred.label}
                    </div>
                    <div className="font-display text-lg font-bold text-[#f2f1ed] mt-1 leading-snug">
                      {cred.title}
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      {cred.meta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
