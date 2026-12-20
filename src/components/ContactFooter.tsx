"use client";

import { ArrowDown, ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import type { Lang, PortfolioContent } from "@/data/portfolio";
import { PROFILE_LINKS, getWhatsAppUrl } from "@/data/portfolio";
import { MtfWatermark } from "./MtfWatermark";
import { Reveal } from "./Reveal";

export function ContactFooter({
  lang,
  content,
}: {
  lang: Lang;
  content: PortfolioContent;
}) {
  const { contact } = content;
  const cvUrl = PROFILE_LINKS.cvPdfUrl[lang];
  const cvFileName =
    lang === "en" ? "AhmadMuqtafi_CV_ENG.pdf" : "AhmadMuqtafi_CV_ID.pdf";
  const whatsappUrl = getWhatsAppUrl(lang);

  return (
    <footer
      id="contact"
      className="surface-sky w-full relative overflow-hidden text-white border-t-2 border-[#0b1623]"
    >
      <MtfWatermark
        tone="sky"
        className="block absolute -right-12 md:-right-24 -top-6 md:-top-10 w-[280px] sm:w-[420px] md:w-[560px] lg:w-[760px] h-auto z-0"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pt-20 md:pt-28 pb-10">
        {/* Monumental sky-blue poster closing headline */}
        <Reveal>
          <div className="pb-14 md:pb-18">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#e3f1fc] mb-4">
              04 {"//"} {contact.eyebrow}
            </div>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.84] text-white">
              <span className="block text-[clamp(3.2rem,10.2vw,8.6rem)]">
                {contact.headingLead}
              </span>{" "}
              <span className="block font-editorial italic font-normal normal-case tracking-normal text-[clamp(2.8rem,7.8vw,6.4rem)] leading-[0.92] text-[#e3f1fc] -mt-1">
                {contact.headingAccent}
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#0b1623] hover:bg-white hover:text-[#0b1623] text-white font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-5 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{contact.whatsappCta}</span>
              </a>
              <a
                href={`mailto:${PROFILE_LINKS.email}?subject=${encodeURIComponent(content.meta.contactEmailSubject)}`}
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
              href={whatsappUrl}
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
                <a
                  href={PROFILE_LINKS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#0b1623] transition-colors whitespace-nowrap"
                >
                  <span>{contact.githubLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={cvUrl}
                  download={cvFileName}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#0b1623] transition-colors whitespace-nowrap"
                >
                  <span>{contact.cvLabel}</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#e3f1fc]">
              {"/ "}
              {contact.disciplinesLabel}
            </div>
            <ul className="space-y-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
              {contact.disciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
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
