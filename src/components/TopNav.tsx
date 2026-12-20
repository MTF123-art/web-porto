"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, X } from "lucide-react";
import { PROFILE_LINKS } from "@/data/portfolio";
import { useLanguage } from "./LanguageContext";

const SECTIONS = ["projects", "experience", "skills", "contact"] as const;

export function TopNav() {
  const { lang, setLang, content, handleDownloadCv } = useLanguage();
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 260) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observers = SECTIONS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      return obs;
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((o) => o?.disconnect());
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) {
      closeRef.current?.focus();
    } else if (document.activeElement === closeRef.current) {
      triggerRef.current?.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const links = [
    { id: "projects", label: content.nav.projects, href: "#projects" },
    { id: "experience", label: content.nav.experience, href: "#experience" },
    { id: "skills", label: content.nav.skills, href: "#skills" },
    { id: "contact", label: content.nav.contact, href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#f2f1ed]/92 backdrop-blur-md border-b border-[#0b1623]/15 py-3.5"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between gap-6">
          {/* Pure typographic wordmark — no box, no SVG icon */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-extrabold tracking-[-0.04em] text-[#0b1623] hover:text-[#1282d4] transition-colors shrink-0 leading-none"
          >
            muqtafi<span className="text-[#1282d4]">.</span>
          </a>

          {/* Clean, airy centered links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {links.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "text-[#0b1623]"
                      : "text-[#465463] hover:text-[#0b1623]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`block h-[1.5px] bg-[#1282d4] absolute left-0 right-0 bottom-0 transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Minimal text controls right */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <div
              role="group"
              aria-label="Language toggle"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`cursor-pointer transition-colors ${
                  lang === "en"
                    ? "text-[#0b1623] font-bold underline decoration-[#0d66a8] decoration-2 underline-offset-4"
                    : "text-[#465463] hover:text-[#0b1623]"
                }`}
              >
                EN
              </button>
              <span className="text-[#0b1623]/30" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                className={`cursor-pointer transition-colors ${
                  lang === "id"
                    ? "text-[#0b1623] font-bold underline decoration-[#0d66a8] decoration-2 underline-offset-4"
                    : "text-[#465463] hover:text-[#0b1623]"
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadCv}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b1623] border-b border-[#0b1623] pb-0.5 hover:text-[#1282d4] hover:border-[#1282d4] cursor-pointer transition-colors"
            >
              <span>{content.nav.cvShort}</span>
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>

          {/* Minimal mobile text toggle (no boxy hamburger button) */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={lang === "en" ? "Open menu" : "Buka menu"}
            aria-expanded={menuOpen}
            className="md:hidden font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0b1623] border-b border-[#0b1623] py-2 min-h-[40px] inline-flex items-center cursor-pointer"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <div
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-[60] md:hidden transition-opacity duration-200 ${
          menuOpen
            ? "opacity-100 pointer-events-auto visible"
            : "opacity-0 pointer-events-none invisible"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0b1623]/55 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "Navigation menu" : "Menu navigasi"}
          className={`absolute top-0 right-0 h-full w-[82vw] max-w-[320px] surface-bone border-l border-[#0b1623]/20 p-7 flex flex-col justify-between transition-transform duration-250 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between pb-6 border-b border-[#0b1623]/15">
              <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#0b1623]">
                muqtafi<span className="text-[#0d66a8]">.</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label={lang === "en" ? "Close menu" : "Tutup menu"}
                className="text-[#0b1623] hover:text-[#0d66a8] min-h-[44px] min-w-[44px] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-5">
              {links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-editorial italic text-3xl text-[#0b1623] hover:text-[#1282d4] transition-colors leading-none"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-10 pt-6 border-t border-[#0b1623]/15 flex items-center justify-between">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`cursor-pointer min-h-[40px] px-1 ${
                    lang === "en"
                      ? "text-[#0b1623] font-bold underline decoration-[#0d66a8] decoration-2 underline-offset-4"
                      : "text-[#465463]"
                  }`}
                >
                  EN
                </button>
                <span className="text-[#0b1623]/25">/</span>
                <button
                  type="button"
                  onClick={() => setLang("id")}
                  className={`cursor-pointer min-h-[40px] px-1 ${
                    lang === "id"
                      ? "text-[#0b1623] font-bold underline decoration-[#0d66a8] decoration-2 underline-offset-4"
                      : "text-[#465463]"
                  }`}
                >
                  ID
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleDownloadCv();
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0b1623] border-b border-[#0b1623] pb-0.5 cursor-pointer"
              >
                <span>{content.meta.secondaryCta}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="relative z-10 pt-5 border-t border-[#0b1623]/15 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-[#1282d4]">
            <a
              href={PROFILE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WhatsApp ↗
            </a>
            <a
              href={PROFILE_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn ↗
            </a>
            <a href={`mailto:${PROFILE_LINKS.email}`} className="hover:underline">
              Email ↗
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
