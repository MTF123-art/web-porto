"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Lang,
  PORTFOLIO_DATA,
  PortfolioContent,
  PROFILE_LINKS,
} from "@/data/portfolio";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  content: PortfolioContent;
  showNotice: (message: string) => void;
  handleDownloadCv: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "muqtafi-portfolio-lang";
const LANG_EVENT = "muqtafi-lang-change";

function subscribeLang(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LANG_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LANG_EVENT, onStoreChange);
  };
}

function getLangSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function getServerLangSnapshot(): Lang {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot
  );
  const [toast, setToast] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const showNotice = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast || paused) return;
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 8000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [toast, paused]);

  const content = PORTFOLIO_DATA[lang];

  const handleDownloadCv = useCallback(() => {
    const url = PROFILE_LINKS.cvPdfUrl[lang];
    if (!url) {
      showNotice(content.meta.cvPlaceholderToast);
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download =
      lang === "en" ? "AhmadMuqtafi_CV_ENG.pdf" : "AhmadMuqtafi_CV_ID.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, [lang, content.meta.cvPlaceholderToast, showNotice]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, content, showNotice, handleDownloadCv }}
    >
      {children}

      {/* Sharp architectural notice toast with recovery links */}
      <div
        role="status"
        aria-live="polite"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] w-[92vw] max-w-lg transition-all duration-300 ${
          toast
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 translate-y-4 pointer-events-none invisible"
        }`}
      >
        {toast && (
          <div className="bg-[#0b1623] border border-[#4eb2f5] text-[#f2f1ed] px-4 py-3.5 plate-shadow-sky flex items-start gap-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-[#0d68ad] text-white px-1.5 py-0.5 shrink-0">
              {lang === "en" ? "INFO" : "INFO"}
            </span>
            <div className="flex-1 min-w-0 space-y-2.5">
              <p className="text-xs leading-relaxed text-[#e6f2fc]">{toast}</p>
              <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] font-bold uppercase tracking-widest">
                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7cc4fa] hover:text-white underline underline-offset-4"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={`mailto:${PROFILE_LINKS.email}?subject=${encodeURIComponent(
                    lang === "en"
                      ? "CV Request — Ahmad Muqtafi"
                      : "Permintaan CV — Ahmad Muqtafi"
                  )}`}
                  className="text-[#7cc4fa] hover:text-white underline underline-offset-4"
                >
                  {lang === "en" ? "Email Request" : "Minta via Email"}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-[#7cc4fa] hover:text-white text-base font-mono leading-none shrink-0 min-h-[32px] min-w-[32px] flex items-center justify-center cursor-pointer"
              aria-label={lang === "en" ? "Close notice" : "Tutup pemberitahuan"}
            >
              ×
            </button>
          </div>
        )}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
