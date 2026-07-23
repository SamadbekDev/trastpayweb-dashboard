"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS, type Lang } from "@/i18n/lang";
import { useI18n } from "@/i18n/useI18n";

const LANG_FLAGS: Record<Lang, string> = {
  ru: "🇷🇺",
  en: "🇺🇸",
  uz: "🇺🇿",
};

export function LangSelector() {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
        aria-label="Language"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="flex h-5 w-5 items-center justify-center text-[16px] leading-none">
          {LANG_FLAGS[lang]}
        </span>
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-30 mt-2 min-w-[160px] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {LANGS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm leading-none hover:bg-slate-50 dark:hover:bg-slate-800 ${
                lang === item.id
                  ? "font-semibold text-brand-blue"
                  : "font-medium text-slate-700 dark:text-slate-200"
              }`}
              onClick={() => {
                setLang(item.id);
                setOpen(false);
              }}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center text-[16px] leading-none"
                aria-hidden
              >
                {LANG_FLAGS[item.id]}
              </span>
              <span className="flex-1 truncate leading-5">{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
