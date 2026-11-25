"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  listAuditLogs,
  type AuditLogItem,
} from "@/modules/audit";

const ACTION_OPTIONS = [
  { value: "", label: "Все действия" },
  { value: "content.draft_saved", label: "Черновик сохранён" },
  { value: "content.published", label: "Публикация" },
  { value: "content.rejected", label: "Отклонение черновика" },
  { value: "media.uploaded", label: "Загрузка файла" },
  { value: "user.created", label: "Создание пользователя" },
  { value: "user.deleted", label: "Удаление пользователя" },
  { value: "auth.login_success", label: "Успешный вход" },
  { value: "auth.login_failed", label: "Неудачный вход" },
  { value: "auth.password_changed", label: "Смена пароля" },
];

function formatWhen(iso: string): string {
  try {
    return new Date(iso).toLocaleString("ru-RU", {
      dateStyle: "short",
      timeStyle: "medium",
    });
  } catch {
    return iso;
  }
}

function metaHint(item: AuditLogItem): string | null {
  const sections = item.meta?.changedSections;
  if (Array.isArray(sections) && sections.length > 0) {
    return sections.join(", ");
  }
  const filename = item.meta?.filename;
  if (typeof filename === "string" && filename.trim()) return filename;
  const targetEmail = item.meta?.targetEmail;
  if (typeof targetEmail === "string" && targetEmail.trim()) {
    return targetEmail;
  }
  return null;
}

export default function AuditPage() {
  const { data: session, status } = useSession();
  const isSuperAdmin = session?.user?.role === "super_admin";

  const [items, setItems] = useState<AuditLogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [action, setAction] = useState("");
  const [actor, setActor] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [appliedAction, setAppliedAction] = useState("");
  const [appliedActor, setAppliedActor] = useState("");
  const [appliedFrom, setAppliedFrom] = useState("");
  const [appliedTo, setAppliedTo] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listAuditLogs({
        page,
        limit,
        action: appliedAction || undefined,
        actor: appliedActor || undefined,
        from: appliedFrom ? new Date(appliedFrom).toISOString() : undefined,
        to: appliedTo
          ? new Date(`${appliedTo}T23:59:59.999`).toISOString()
          : undefined,
      });
      setItems(data.items);
      setTotal(data.total);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [page, limit, appliedAction, appliedActor, appliedFrom, appliedTo]);

  useEffect(() => {
    if (status === "loading") return;
    if (!isSuperAdmin) {
      setLoading(false);
      return;
    }
    void reload();
  }, [status, isSuperAdmin, reload]);

  function onFilter(e: FormEvent) {
    e.preventDefault();
    setPage(1);
    setAppliedAction(action);
    setAppliedActor(actor);
    setAppliedFrom(from);
    setAppliedTo(to);
  }

  function clearFilters() {
    setAction("");
    setActor("");
    setFrom("");
    setTo("");
    setPage(1);
    setAppliedAction("");
    setAppliedActor("");
    setAppliedFrom("");
    setAppliedTo("");
  }

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-6xl text-sm text-slate-500">Загрузка…</div>
    );
  }

  if (!isSuperAdmin) {
    return (
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Доступ только для super_admin.
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Журнал действий
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Кто что изменил и когда: контент, медиа, пользователи, вход в CMS.
        </p>
      </div>

      <form
        onSubmit={onFilter}
        className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950 sm:p-5"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Действие
            </span>
            <select
              className="field w-full"
              value={action}
              onChange={(e) => setAction(e.target.value)}
            >
              {ACTION_OPTIONS.map((opt) => (
                <option key={opt.value || "all"} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Email
            </span>
            <input
              type="text"
              className="field w-full"
              value={actor}
              onChange={(e) => setActor(e.target.value)}
              placeholder="часть email"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              С
            </span>
            <input
              type="date"
              className="field w-full"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              По
            </span>
            <input
              type="date"
              className="field w-full"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn-primary" disabled={loading}>
            Применить
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
            onClick={clearFilters}
            disabled={loading}
          >
            Сбросить
          </button>
        </div>
      </form>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold">Когда</th>
                <th className="px-4 py-3 font-semibold">Кто</th>
                <th className="px-4 py-3 font-semibold">Действие</th>
                <th className="px-4 py-3 font-semibold">Описание</th>
                <th className="px-4 py-3 font-semibold">IP</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-slate-500"
                  >
                    Загрузка…
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-slate-500"
                  >
                    Записей пока нет
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const hint = metaHint(item);
                  return (
                    <tr
                      key={item.id}
                      className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                    >
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-200">
                        {formatWhen(item.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {item.actorEmail ?? "—"}
                        </div>
                        {item.actorRole ? (
                          <div className="text-xs text-slate-500">
                            {item.actorRole}
                          </div>
                        ) : null}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                        {item.action}
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-200">
                        <div>{item.summary}</div>
                        {hint ? (
                          <div className="mt-0.5 text-xs text-slate-500">
                            {hint}
                          </div>
                        ) : null}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                        {item.ip ?? "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
          <span className="text-slate-500">
            Всего: {total}
            {total > 0 ? ` · стр. ${page} / ${totalPages}` : null}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40 dark:border-slate-700"
              disabled={loading || page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Назад
            </button>
            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40 dark:border-slate-700"
              disabled={loading || page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Вперёд
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
