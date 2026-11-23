"use client";

import { useCallback, useState, type DragEvent, type ReactNode } from "react";
import { redirectToLoginOnUnauthorized } from "@/modules/auth/unauthorized";

type Props = {
  title: string;
  locked?: boolean;
  children: ReactNode;
  className?: string;
};

/** Uniform section shell — fixed min-height so all blocks share the same rhythm */
export function SectionFrame({
  title,
  locked = false,
  children,
  className = "",
}: Props) {
  return (
    <section
      className={`relative min-h-[420px] overflow-x-auto rounded-2xl border border-dashed border-slate-300 bg-[#f3f4f6] dark:border-slate-700 dark:bg-slate-800 p-6 ${
        locked ? "opacity-70" : ""
      } ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-slate-300" />
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </h2>
        </div>
        {locked ? (
          <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
            Заблокировано
          </span>
        ) : (
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-brand-blue">
            DYNAMIC
          </span>
        )}
      </div>
      <div className={locked ? "pointer-events-none select-none" : ""}>
        {children}
      </div>
    </section>
  );
}

export function SectionBar({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded bg-slate-300/80 dark:bg-slate-600/70 ${className}`} />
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
            : "border-slate-400 bg-slate-200/80 dark:border-slate-600 dark:bg-slate-700/50"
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
            src={src}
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
            src={src}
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
                Drop или клик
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

export function DynamicField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-blue-200/80 bg-white/90 p-2 shadow-sm dark:border-blue-400/30 dark:bg-slate-900/60">
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-brand-blue dark:text-blue-300">
        DYNAMIC: {label}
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
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            active === t.id
              ? "bg-brand-blue text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
