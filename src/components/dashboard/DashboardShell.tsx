"use client";

import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  EDITABLE_SECTION_KEYS,
  type SectionKey,
} from "@/types/content";
import { LANGS, type Lang } from "@/i18n/lang";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { ThemeContext } from "@/providers/ThemeProvider";
import { useContent } from "./ContentProvider";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const { data: session } = useSession();
  const {
    meta,
    saving,
    publishing,
    message,
    error,
    saveDraft,
    publish,
    loading,
  } = useContent();

  const isPublisher = session?.user?.role === "publisher";

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="shrink-0 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t("appName")}
          </p>
          <h1 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
            {t("skeleton")}
          </h1>
          {/*<p className="mt-1 text-xs text-slate-500 dark:text-slate-300">*/}
          {/*  {t("noHeaderNoCalculator")}*/}
          {/*</p>*/}
        </div>
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto p-3">
          <Link
            href="/dashboard"
            className={`block rounded-lg px-3 py-2 text-sm font-medium ${
              pathname === "/dashboard"
                ? "bg-blue-50 text-brand-blue"
                : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
            }`}
          >
            {t("overviewAll")}
          </Link>
          {EDITABLE_SECTION_KEYS.map((key) => {
            const href = `/dashboard/${key}`;
            const active = pathname === href;
            return (
              <Link
                key={key}
                href={href}
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                  active
                    ? "bg-blue-50 text-brand-blue"
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
                }`}
              >
                {SECTION_LABELS_BY_LANG[lang][key as SectionKey]}
              </Link>
            );
          })}
          <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t("locked")}
            </p>
            <p className="mt-1 px-3 text-xs text-slate-400 dark:text-slate-400">
              {SECTION_LABELS_BY_LANG[lang].header}
            </p>
            <p className="px-3 text-xs text-slate-400 dark:text-slate-400">
              {SECTION_LABELS_BY_LANG[lang].depositCalculator}
            </p>
          </div>
        </nav>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                meta.hasUnpublishedChanges
                  ? "bg-amber-100 text-amber-800"
                  : "bg-emerald-100 text-emerald-800"
              }`}
            >
              {meta.hasUnpublishedChanges
                ? t("statusHasDraft")
                : t("statusDraftMatched")}
            </span>
            {meta.usingMockFallback ? (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {t("statusMockFallback")}
              </span>
            ) : null}
            <button
              type="button"
              className="btn-primary"
              disabled={saving || loading}
              onClick={() => void saveDraft()}
            >
              {saving ? t("saving") : t("saveDraft")}
            </button>
            {isPublisher ? (
              <button
                type="button"
                className="btn-secondary"
                disabled={publishing || loading}
                onClick={() => void publish()}
              >
                {publishing ? t("publishing") : t("publish")}
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <LangSelector />
            {/*<ThemeToggle />*/}
            <UserMenu />
          </div>
        </header>

        {(message || error) && (
          <div
            className={`shrink-0 px-6 py-2 text-sm ${
              error
                ? "bg-red-50 text-red-700"
                : "bg-emerald-50 text-emerald-700"
            }`}
          >
            {error ?? message}
          </div>
        )}

        <main className="min-h-0 flex-1 overflow-y-auto bg-[#eceff3] p-6 dark:bg-slate-900">
          {loading ? (
            <p className="text-slate-500 dark:text-slate-300">Загрузка контента…</p>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}

function LangSelector() {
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

function ThemeToggle() {
  const { t } = useI18n();
  const themeCtx = useContext(ThemeContext);
  const theme = themeCtx?.theme ?? "light";
  const toggleTheme = () => themeCtx?.toggle?.();

  return (
    <button
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={theme === "dark" ? t("themeDark") : t("themeLight")}
    >
      <span className="sr-only">
        {theme === "dark" ? t("themeDark") : t("themeLight")}
      </span>
      {theme === "dark" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

function UserMenu() {
  const { t } = useI18n();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const displayName = session?.user?.name ?? session?.user?.email ?? "Admin";
  const role = session?.user?.role ?? "admin";
  const initials = getInitials(displayName);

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
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-slate-50 dark:hover:bg-slate-900"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-300 text-xs font-bold uppercase text-white dark:bg-slate-600">
          {initials}
        </span>
        <span className="hidden max-w-[160px] truncate text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-200 sm:block">
          {displayName}
        </span>
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <div className="flex justify-center border-b border-slate-100 px-4 py-5 dark:border-slate-800">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-300 text-lg font-bold uppercase text-white dark:bg-slate-600">
              {initials}
            </span>
          </div>
          <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {displayName}
            </p>
            <p className="truncate text-xs capitalize text-slate-500 dark:text-slate-400">
              {role}
            </p>
          </div>
          {/*<button*/}
          {/*  type="button"*/}
          {/*  className="flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"*/}
          {/*  onClick={() => setOpen(false)}*/}
          {/*>*/}
          {/*  <SettingsIcon />*/}
          {/*  {t("accountSettings")}*/}
          {/*</button>*/}
          <button
            type="button"
            className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogoutIcon />
            {t("logout")}
          </button>
        </div>
      ) : null}
    </div>
  );
}

const LANG_FLAGS: Record<Lang, string> = {
  ru: "🇷🇺",
  en: "🇺🇸",
  uz: "🇺🇿",
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function SunIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 18.25C15.452 18.25 18.25 15.452 18.25 11.9999C18.25 8.54801 15.452 5.75 12 5.75C8.54803 5.75 5.75 8.54801 5.75 11.9999C5.75 15.452 8.54803 18.25 12 18.25Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M12 2V4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 19.5V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M2 12H4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M19.5 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4.22 4.22L5.99 5.99" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.01 18.01L19.78 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M19.78 4.22L18.01 5.99" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M5.99 18.01L4.22 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M21 14.5C20.02 14.74 19 14.87 17.95 14.87C13.03 14.87 9 10.84 9 5.92C9 4.87 9.13 3.86 9.37 2.87C5.44 4.25 2.75 8.02 2.75 12.42C2.75 17.59 6.95 21.75 12.15 21.75C16.52 21.75 20.24 19.06 21 14.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}
