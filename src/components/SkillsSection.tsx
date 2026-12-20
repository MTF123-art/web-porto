"use client";

import { useLanguage } from "./LanguageContext";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  const { lang, content } = useLanguage();
  const { skills } = content;

  return (
    <section
      id="skills"
      className="surface-bone w-full relative py-20 md:py-28 border-t border-[#0b1623]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        <Reveal>
          <div className="w-full pb-10 border-b-2 border-[#0b1623] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#0d66a8] mb-3">
                03 {"//"} {skills.eyebrow}
              </div>
              <h2
                aria-label={lang === "en" ? "TECH specifications." : "SPESIFIKASI teknis."}
                className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.9] text-[#0b1623] text-[clamp(2.6rem,6vw,5rem)]"
              >
                {lang === "en" ? (
                  <>
                    TECH{" "}
                    <span className="font-editorial italic font-normal normal-case tracking-normal text-[#1282d4]">
                      specifications.
                    </span>
                  </>
                ) : (
                  <>
                    SPESIFIKASI{" "}
                    <span className="font-editorial italic font-normal normal-case tracking-normal text-[#1282d4]">
                      teknis.
                    </span>
                  </>
                )}
              </h2>
            </div>
            <p className="text-sm text-[#465463] max-w-sm leading-relaxed">
              {skills.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Sharp Swiss Spec Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-x border-[#0b1623] divide-y sm:divide-y-0 lg:divide-x divide-[#0b1623]/25 bg-white/60">
          {skills.groups.map((group, idx) => (
            <Reveal
              key={group.title}
              delayMs={idx * 45}
              className="border-b sm:border-b lg:border-b-0 border-[#0b1623]/20 sm:odd:border-r lg:odd:border-r-0"
            >
              <div className="p-6 md:p-8 h-full flex flex-col">
                <div className="pb-4 mb-5 border-b border-[#0b1623]">
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-[#0d66a8]">
                    {lang === "en" ? "SPEC" : "SPEK"} 0{idx + 1} · {group.subtitle}
                  </div>
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-[#0b1623] mt-1">
                    {group.title}
                  </h3>
                </div>

                <ul className="space-y-2 flex-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-3 py-1 border-b border-[#0b1623]/10 last:border-b-0 text-sm font-medium text-[#0b1623]"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 bg-[#1282d4] shrink-0"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
