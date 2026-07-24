import type { Lang } from "@/i18n/lang";
import type { LocalizedString } from "./types";

function cleanPart(v: unknown): string {
  if (typeof v !== "string") return "";
  if (v === "[object Object]") return "";
  return v;
}

/** Normalize any legacy / corrupted value into LocalizedString. */
export function ensureL(value: unknown): LocalizedString {
  if (typeof value === "string") {
    return { ru: cleanPart(value), uz: "", en: "" };
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    return {
      ru: cleanPart(o.ru),
      uz: cleanPart(o.uz),
      en: cleanPart(o.en),
    };
  }
  return { ru: "", uz: "", en: "" };
}

export function emptyL(): LocalizedString {
  return { ru: "", uz: "", en: "" };
}

/** Seed RU (and leave uz/en empty) from a plain string. */
export function fromPlain(text: string): LocalizedString {
  return { ru: cleanPart(text), uz: "", en: "" };
}

export function getL(ls: LocalizedString | unknown, lang: Lang): string {
  return ensureL(ls)[lang];
}

export function setL(
  ls: LocalizedString | unknown,
  lang: Lang,
  text: string
): LocalizedString {
  return { ...ensureL(ls), [lang]: text };
}

export function hasL(ls: LocalizedString | unknown, lang: Lang): boolean {
  return Boolean(ensureL(ls)[lang].trim());
}

/** Prefer given lang, else first non-empty translation. */
export function displayL(
  ls: LocalizedString | unknown,
  prefer: Lang = "ru"
): string {
  const normalized = ensureL(ls);
  const preferred = normalized[prefer].trim();
  if (preferred) return preferred;
  for (const lang of ["ru", "uz", "en"] as const) {
    if (normalized[lang].trim()) return normalized[lang];
  }
  return "";
}
