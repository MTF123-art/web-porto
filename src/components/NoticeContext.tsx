"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { PortfolioContent } from "@/data/portfolio";
import { PROFILE_LINKS } from "@/data/portfolio";

interface NoticeContextValue {
  showNotice: (message: string) => void;
}

const NoticeContext = createContext<NoticeContextValue | null>(null);

export function NoticeProvider({
  content,
  children,
}: {
  content: PortfolioContent;
  children: React.ReactNode;
}) {
  const [toast, setToast] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNotice = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast || paused) return;
    timerRef.current = setTimeout(() => setToast(null), 8000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [toast, paused]);

  const { meta } = content;

  return (
    <NoticeContext.Provider value={{ showNotice }}>
      {children}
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
              INFO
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
                  href={`mailto:${PROFILE_LINKS.email}?subject=${encodeURIComponent(meta.noticeEmailSubject)}`}
                  className="text-[#7cc4fa] hover:text-white underline underline-offset-4"
                >
                  {meta.noticeEmailCta}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-[#7cc4fa] hover:text-white text-base font-mono leading-none shrink-0 min-h-[32px] min-w-[32px] flex items-center justify-center cursor-pointer"
              aria-label={meta.noticeCloseLabel}
            >
              ×
            </button>
          </div>
        )}
      </div>
    </NoticeContext.Provider>
  );
}

export function useNotice() {
  const ctx = useContext(NoticeContext);
  if (!ctx) {
    throw new Error("useNotice must be used within NoticeProvider");
  }
  return ctx;
}
