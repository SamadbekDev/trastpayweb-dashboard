"use client";

import { useCallback, useEffect, useState } from "react";
import {
  applicationFileUrl,
  deleteApplication,
  listApplications,
  setApplicationStatus,
  type ApplicationStatus,
  type JobApplication,
} from "@/modules/applications/applications-api";

const LIMIT = 20;

const FILTERS: { value: ApplicationStatus | ""; label: string }[] = [
  { value: "", label: "Все" },
  { value: "new", label: "Новые" },
  { value: "viewed", label: "Просмотренные" },
  { value: "archived", label: "Архив" },
];

const STATUS_BADGE: Record<ApplicationStatus, { label: string; className: string }> = {
  new: { label: "Новое", className: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300" },
  viewed: { label: "Просмотрено", className: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" },
  archived: { label: "В архиве", className: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
};

const formatWhen = (iso: string) => {
  try {
    return new Date(iso).toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short" });
  } catch {
    return iso;
  }
};

const formatSize = (bytes: number | null) =>
  bytes == null ? "" : bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const btn =
  "rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900";

/** CVs sent from the site's «Вакансии» page. */
export default function ResumesPage() {
  const [items, setItems] = useState<JobApplication[]>([]);
  const [total, setTotal] = useState(0);
  const [unread, setUnread] = useState(0);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<ApplicationStatus | "">("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listApplications({ page, limit: LIMIT, status: filter || undefined });
      setItems(data.items);
      setTotal(data.total);
      setUnread(data.unread);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  }, [page, filter]);

  useEffect(() => {
    void reload();
  }, [reload]);

  async function run(id: string, action: () => Promise<unknown>) {
    setBusyId(id);
    setError(null);
    try {
      await action();
      await reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка");
    } finally {
      setBusyId(null);
    }
  }

  /** Opening a new CV marks it as viewed. */
  function toggle(item: JobApplication) {
    const next = openId === item.id ? null : item.id;
    setOpenId(next);
    if (next && item.status === "new") void run(item.id, () => setApplicationStatus(item.id, "viewed"));
  }

  function remove(item: JobApplication) {
    if (!window.confirm(`Удалить резюме «${item.name}» без возможности восстановления?`)) return;
    void run(item.id, () => deleteApplication(item.id));
  }

  const totalPages = Math.max(1, Math.ceil(total / LIMIT));

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Резюме с сайта</h1>
        <p className="mt-1 text-sm text-slate-500">
          Анкеты, отправленные через форму на странице «Вакансии». Новые: {unread}.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value || "all"}
            type="button"
            onClick={() => {
              setFilter(f.value);
              setPage(1);
            }}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              filter === f.value
                ? "bg-brand-blue text-white"
                : "border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : null}

      <div className="space-y-3">
        {loading && items.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">Загрузка…</p>
        ) : items.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-500 dark:border-slate-700">
            Резюме пока нет
          </p>
        ) : (
          items.map((item) => {
            const open = openId === item.id;
            const badge = STATUS_BADGE[item.status];
            const busy = busyId === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-xl border bg-white dark:bg-slate-950 ${
                  item.status === "new" ? "border-brand-blue/40" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item)}
                  className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-left"
                  aria-expanded={open}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-slate-900 dark:text-slate-100">{item.name}</span>
                    <span className="block truncate text-xs text-slate-500">
                      {item.vacancyTitle ? `Вакансия: ${item.vacancyTitle}` : "Общее резюме"}
                      {item.fileName ? " · 📎 файл" : ""}
                    </span>
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badge.className}`}>{badge.label}</span>
                  <span className="whitespace-nowrap text-xs text-slate-500">{formatWhen(item.createdAt)}</span>
                </button>

                {open ? (
                  <div className="space-y-4 border-t border-slate-100 px-4 py-4 text-sm dark:border-slate-800">
                    <dl className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Телефон</dt>
                        <dd>
                          <a className="text-brand-blue hover:underline" href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}>
                            {item.phone}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">E-mail</dt>
                        <dd>
                          <a className="text-brand-blue hover:underline" href={`mailto:${item.email}`}>
                            {item.email}
                          </a>
                        </dd>
                      </div>
                    </dl>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Позиция и опыт</p>
                      <p className="mt-1 whitespace-pre-line text-slate-800 dark:text-slate-200">{item.message}</p>
                    </div>
                    {item.fileName ? (
                      <a href={applicationFileUrl(item.id)} className="btn-primary inline-flex items-center gap-2">
                        Скачать резюме ({item.fileName}, {formatSize(item.fileSize)})
                      </a>
                    ) : null}
                    <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                      {item.status !== "archived" ? (
                        <button type="button" className={btn} disabled={busy} onClick={() => run(item.id, () => setApplicationStatus(item.id, "archived"))}>
                          В архив
                        </button>
                      ) : (
                        <button type="button" className={btn} disabled={busy} onClick={() => run(item.id, () => setApplicationStatus(item.id, "viewed"))}>
                          Вернуть из архива
                        </button>
                      )}
                      {item.status !== "new" ? (
                        <button type="button" className={btn} disabled={busy} onClick={() => run(item.id, () => setApplicationStatus(item.id, "new"))}>
                          Отметить как новое
                        </button>
                      ) : null}
                      <button
                        type="button"
                        className={`${btn} ml-auto border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400`}
                        disabled={busy}
                        onClick={() => remove(item)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })
        )}
      </div>

      {total > LIMIT ? (
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">
            Всего: {total} · стр. {page} / {totalPages}
          </span>
          <div className="flex gap-2">
            <button type="button" className={btn} disabled={loading || page <= 1} onClick={() => setPage((p) => p - 1)}>
              Назад
            </button>
            <button type="button" className={btn} disabled={loading || page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Вперёд
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
