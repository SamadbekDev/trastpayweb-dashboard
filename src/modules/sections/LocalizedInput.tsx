"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/i18n/lang";
import { LANGS } from "@/i18n/lang";
import { useI18n } from "@/i18n/useI18n";
import type { LocalizedString } from "@/modules/content/types";
import { getL, hasL, setL, ensureL } from "@/modules/content/localized";

type Props = {
  label?: string;
  value: LocalizedString;
  onChange: (next: LocalizedString) => void;
  className?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
};

const TAB_IDS = LANGS.map((l) => l.id);

/**
 * Single text control with RU | UZ | EN mini-tabs.
 * Active tab follows the CMS UI language; can be overridden per field.
 */
export function LocalizedInput({
  label,
  value,
  onChange,
  className = "field",
  multiline = false,
  rows = 3,
  placeholder,
}: Props) {
  const { lang: uiLang } = useI18n();
  const [lang, setLang] = useState<Lang>(uiLang);

  useEffect(() => {
    setLang(uiLang);
  }, [uiLang]);

  const normalized = ensureL(value);
  const text = getL(normalized, lang);

  return (
    <div className="w-full">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        {label ? (
          <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-blue dark:text-blue-300">
            DYNAMIC: {label}
          </p>
        ) : (
          <span />
        )}
        <div
          className="inline-flex rounded-md bg-slate-100 p-0.5 dark:bg-slate-800"
          role="tablist"
          aria-label="Язык текста"
        >
          {TAB_IDS.map((id) => {
            const active = lang === id;
            const filled = hasL(normalized, id);
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`relative rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide transition ${
                  active
                    ? "bg-white text-brand-blue shadow-sm dark:bg-slate-950 dark:text-blue-300"
                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                }`}
                onClick={() => setLang(id)}
              >
                {id}
                {!filled ? (
                  <span
                    className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-amber-400"
                    title="Нет перевода"
                    aria-hidden
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
      {multiline ? (
        <textarea
          className={className}
          rows={rows}
          value={text}
          placeholder={placeholder ?? `Текст (${lang.toUpperCase()})`}
          onChange={(e) => onChange(setL(normalized, lang, e.target.value))}
        />
      ) : (
        <input
          className={className}
          value={text}
          placeholder={placeholder ?? `Текст (${lang.toUpperCase()})`}
          onChange={(e) => onChange(setL(normalized, lang, e.target.value))}
        />
      )}
    </div>
  );
}
