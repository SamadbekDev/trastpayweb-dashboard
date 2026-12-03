"use client";

import { useCallback, useState, type DragEvent, type ReactNode } from "react";
import { redirectToLoginOnUnauthorized } from "@/modules/auth/unauthorized";
import { previewSrc } from "@/shared/site-url";

type Props = {
  title: string;
  locked?: boolean;
  children: ReactNode;
  className?: string;
};

/** Uniform section card — every editor block shares the same look. */
export function SectionFrame({
  title,
  locked = false,
  children,
  className = "",
}: Props) {
  return (
    <section
      className={`relative overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-950 ${
        locked ? "opacity-70" : ""
      } ${className}`}
    >
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h2>
        {locked ? (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Заблокировано
          </span>
        ) : null}
      </div>
      <div className={locked ? "pointer-events-none select-none" : ""}>
        {children}
      </div>
    </section>
  );
}

export function SectionBar({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded bg-slate-200 dark:bg-slate-700/70 ${className}`} />
  );
}

type SectionImageProps = {
  className?: string;
  label?: string;
  /** Current image URL — shown as preview in the skeleton box */
  src?: string;
  /** When set, box accepts click/drop upload and calls onChange with new URL */
  onChange?: (url: string) => void;
  /** Preview fit — contain keeps icons/photos unstretched (default) */
  fit?: "contain" | "cover";
  /** "video" accepts mp4/webm and previews a muted looping video */
  kind?: "image" | "video";
};

export function SectionImage({
  className = "",
  label,
  src,
  onChange,
  fit = "contain",
  kind = "image",
}: SectionImageProps) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = useCallback(
    async (file: File) => {
      if (!onChange) return;
      if (!file.type.startsWith(`${kind}/`)) {
        setError(kind === "video" ? "Нужен видеофайл (mp4, webm)" : "Нужен файл изображения");
        return;
      }
      setUploading(true);
      setError(null);
      try {
        const form = new FormData();
        form.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: form });
        if (res.status === 401) {
          await redirectToLoginOnUnauthorized();
          throw new Error("Требуется авторизация");
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        onChange(data.url as string);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Ошибка загрузки");
      } finally {
        setUploading(false);
      }
    },
    [onChange, kind]
  );

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadFile(file);
  }

  const interactive = Boolean(onChange);

  return (
    <div className="space-y-1">
      <label
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed text-slate-500 transition ${
          interactive ? "cursor-pointer" : ""
        } ${
          dragOver
            ? "border-brand-blue bg-blue-50"
            : "border-slate-300 bg-slate-50 hover:border-brand-blue hover:bg-blue-50/40 dark:border-slate-600 dark:bg-slate-800/60"
        } ${className}`}
        onDragOver={
          interactive
            ? (e) => {
                e.preventDefault();
                setDragOver(true);
              }
            : undefined
        }
        onDragLeave={interactive ? () => setDragOver(false) : undefined}
        onDrop={interactive ? onDrop : undefined}
      >
        {src && kind === "video" ? (
          <video
            src={previewSrc(src)}
            muted
            loop
            autoPlay
            playsInline
            className={`absolute inset-0 h-full w-full ${
              fit === "cover" ? "object-cover" : "object-contain"
            }`}
          />
        ) : src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewSrc(src)}
            alt=""
            className={`absolute inset-0 h-full w-full ${
              fit === "cover" ? "object-cover" : "object-contain"
            }`}
          />
        ) : (
          <>
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            {label ? (
              <span className="mt-2 max-w-[90%] text-center text-[10px] font-medium uppercase tracking-wide">
                {label}
              </span>
            ) : null}
            {interactive ? (
              <span className="mt-1 text-[10px] text-slate-400">
                Перетащите файл или нажмите
              </span>
            ) : null}
          </>
        )}
        {src && interactive ? (
          <span className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-white">
            {uploading ? "Загрузка…" : "Сменить"}
          </span>
        ) : null}
        {uploading && !src ? (
          <span className="mt-2 text-[10px] text-brand-blue">Загрузка…</span>
        ) : null}
        {interactive ? (
          <input
            type="file"
            accept={kind === "video" ? "video/mp4,video/webm" : "image/*"}
            className="absolute inset-0 cursor-pointer opacity-0"
            disabled={uploading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void uploadFile(file);
              e.target.value = "";
            }}
          />
        ) : null}
      </label>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

const DOC_ACCEPT =
  ".pdf,.docx,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/**
 * A document link: upload a PDF / Word / Excel file (stored by dashboard-api) or paste
 * any link (an external page, a page of the site like /o-banke/ustav).
 */
export function FileField({
  label,
  value,
  onChange,
  placeholder = "Загрузите файл или вставьте ссылку",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      if (res.status === 401) {
        await redirectToLoginOnUnauthorized();
        throw new Error("Требуется авторизация");
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || "Ошибка загрузки");
      // Stored files are served by id; the name keeps the type (PDF / DOCX) visible on the site.
      onChange(`${data.url as string}?name=${encodeURIComponent(file.name)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setUploading(false);
    }
  }

  return (
    <DynamicField label={label}>
      <div className="flex flex-wrap items-center gap-2">
        <input
          className="field min-w-0 flex-1 text-sm"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        <label className={`btn-secondary cursor-pointer text-xs ${uploading ? "opacity-60" : ""}`}>
          {uploading ? "Загрузка…" : "Загрузить файл"}
          <input
            type="file"
            className="sr-only"
            accept={DOC_ACCEPT}
            disabled={uploading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void upload(file);
            }}
          />
        </label>
        {value ? (
          <a
            className="text-xs text-blue-600 underline"
            href={previewSrc(value)}
            target="_blank"
            rel="noreferrer"
          >
            Открыть
          </a>
        ) : null}
      </div>
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
      <p className="mt-1 text-[11px] text-slate-400">PDF, DOCX или XLSX до 20 МБ</p>
    </DynamicField>
  );
}

export function DynamicField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
        {label}
      </p>
      {children}
    </div>
  );
}

export function SectionTabs<T extends string>({
  tabs,
  active,
  onChange,
  className = "mb-5",
}: {
  tabs: ReadonlyArray<{ id: T; label: string }>;
  active: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
            active === t.id
              ? "bg-brand-blue text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
