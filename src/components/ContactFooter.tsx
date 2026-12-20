"use client";

import { ArrowDown, ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { PROFILE_LINKS } from "@/data/portfolio";
import { useLanguage } from "./LanguageContext";
import { Reveal } from "./Reveal";

export function ContactFooter() {
  const { lang, content, handleDownloadCv, showNotice } = useLanguage();
  const { contact, meta } = content;

  return (
    <footer
      id="contact"
      className="surface-sky w-full relative overflow-hidden text-white border-t-2 border-[#0b1623]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pt-20 md:pt-28 pb-10">
        {/* Monumental sky-blue poster closing headline */}
        <Reveal>
          <div className="pb-14 md:pb-18">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#e3f1fc] mb-4">
              04 {"//"} {contact.eyebrow}
            </div>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.84] text-white text-[clamp(3.2rem,10.2vw,8.6rem)]">
              {lang === "en" ? "OPEN TO WORK" : "SIAP BERGABUNG"}
            </h2>
            <div className="font-editorial italic text-[clamp(2.8rem,7.8vw,6.4rem)] leading-[0.92] text-[#e3f1fc] -mt-1">
              {lang === "en" ? "let's talk." : "mari berdiskusi."}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#0b1623] hover:bg-white hover:text-[#0b1623] text-white font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-5 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{contact.whatsappCta}</span>
              </a>
              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                className="inline-flex items-center gap-2.5 border-2 border-white bg-transparent hover:bg-white hover:text-[#0b1623] text-white font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-5 py-3.5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{contact.emailCta}</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Sharp 3-column architectural footer */}
        <div className="border-t border-white/45 pt-12 pb-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#e3f1fc]">
              {"/ "}
              {contact.metaHeading}
            </div>
            <a
              href={`mailto:${PROFILE_LINKS.email}`}
              className="block font-display text-[clamp(0.85rem,1.4vw,1.1rem)] font-bold uppercase tracking-wide text-white hover:text-[#0b1623] transition-colors whitespace-nowrap"
            >
              {PROFILE_LINKS.email}
            </a>
            <a
              href={PROFILE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-white hover:text-[#0b1623] transition-colors"
            >
              <span>{PROFILE_LINKS.phoneDisplay}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <p className="text-xs leading-relaxed text-white/95 max-w-sm pt-1">
              {contact.description}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#e3f1fc]">
              {"/ "}
              {contact.networkHeading}
            </div>
            <ul className="space-y-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <li>
                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#0b1623] transition-colors whitespace-nowrap"
                >
                  <span>{contact.linkedinLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                {PROFILE_LINKS.githubUrl ? (
                  <a
                    href={PROFILE_LINKS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white hover:text-[#0b1623] transition-colors whitespace-nowrap"
                  >
                    <span>GITHUB</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => showNotice(meta.githubPlaceholderToast)}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-[#0b1623] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{contact.githubLabel}</span>
                  </button>
                )}
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#0b1623] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{contact.cvLabel}</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#e3f1fc]">
              {"/ "}
              {lang === "en" ? "DISCIPLINES" : "DISIPLIN"}
            </div>
            <ul className="space-y-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
              <li>Full Stack Web</li>
              <li>Laravel &amp; REST API</li>
              <li>Mobile (Flutter)</li>
              <li>{lang === "en" ? "IoT Integration" : "Integrasi IoT"}</li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t border-white/35 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          <div>{contact.copyright}</div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 hover:text-[#0b1623] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>{contact.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
