"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  createUser,
  deleteUser,
  listUsers,
  validatePassword,
  type AdminUser,
} from "@/modules/users";

export default function AdminsPage() {
  const { data: session, status } = useSession();
  const isSuperAdmin = session?.user?.role === "super_admin";
  const currentEmail = session?.user?.email?.toLowerCase() ?? null;

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const [pendingDelete, setPendingDelete] = useState<AdminUser | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await listUsers());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "loading") return;
    if (!isSuperAdmin) {
      setLoading(false);
      return;
    }
    void reload();
  }, [status, isSuperAdmin, reload]);

  useEffect(() => {
    if (!pendingDelete) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && deletingId === null) {
        setPendingDelete(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pendingDelete, deletingId]);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);
    setDeleteError(null);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail) {
      setFormError("Укажите email");
      return;
    }
    const passwordError = validatePassword(trimmedPassword);
    if (passwordError) {
      setFormError(passwordError);
      return;
    }

    setCreating(true);
    try {
      const created = await createUser({
        email: trimmedEmail,
        password: trimmedPassword,
      });
      setEmail("");
      setPassword("");
      setFormSuccess(`Админ ${created.email} создан. Временный пароль передайте вручную.`);
      await reload();
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "Не удалось создать");
    } finally {
      setCreating(false);
    }
  }

  function requestDelete(user: AdminUser) {
    if (currentEmail && user.email.toLowerCase() === currentEmail) {
      return;
    }
    setDeleteError(null);
    setPendingDelete(user);
  }

  function closeDeleteDialog() {
    if (deletingId !== null) return;
    setPendingDelete(null);
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    if (
      currentEmail &&
      pendingDelete.email.toLowerCase() === currentEmail
    ) {
      setPendingDelete(null);
      return;
    }

    setDeleteError(null);
    setFormSuccess(null);
    setDeletingId(pendingDelete.id);
    try {
      await deleteUser(pendingDelete.id);
      setPendingDelete(null);
      await reload();
    } catch (err: unknown) {
      setPendingDelete(null);
      setDeleteError(
        err instanceof Error ? err.message : "Не удалось удалить админа"
      );
    } finally {
      setDeletingId(null);
    }
  }

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-4xl text-sm text-slate-500">Загрузка…</div>
    );
  }

  if (!isSuperAdmin) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Доступ только для super_admin.
      </div>
    );
  }

  const isDeleting = deletingId !== null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Администраторы
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Создавайте админов с временным паролем. При первом входе им нужно
          задать постоянный пароль. Роль всегда{" "}
          <span className="font-medium text-slate-700">admin</span> — только
          черновик, без публикации.
        </p>
      </div>

      <form
        onSubmit={(e) => void onCreate(e)}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950 sm:p-5"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Новый админ
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Email
            </span>
            <input
              type="email"
              className="field w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              autoComplete="off"
              disabled={creating}
              required
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Временный пароль
            </span>
            <input
              type="text"
              className="field w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="мин. 8 символов, буква и цифра"
              autoComplete="off"
              disabled={creating}
              required
            />
          </label>
        </div>
        {formError ? (
          <p className="text-sm text-red-600">{formError}</p>
        ) : null}
        {formSuccess ? (
          <p className="text-sm text-emerald-700">{formSuccess}</p>
        ) : null}
        <button type="submit" className="btn-primary" disabled={creating}>
          {creating ? "Создание…" : "Создать админа"}
        </button>
      </form>

      {loading ? (
        <p className="text-sm text-slate-500">Загрузка списка…</p>
      ) : null}

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {deleteError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {deleteError}
        </div>
      ) : null}

      {!loading && !error ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Роль</th>
                <th className="px-4 py-3 font-semibold">Смена пароля</th>
                <th className="px-4 py-3 font-semibold">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-slate-500"
                  >
                    Пользователей пока нет
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const isSelf =
                    !!currentEmail &&
                    user.email.toLowerCase() === currentEmail;

                  return (
                    <tr key={user.id}>
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                        {user.email}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold dark:bg-slate-800">
                          {user.role === "super_admin" ? "Суперадмин" : "Редактор"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {user.mustChangePassword === true
                          ? "Требуется"
                          : user.mustChangePassword === false
                            ? "Нет"
                            : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {isSelf ? (
                          <span className="text-xs text-slate-400">Вы</span>
                        ) : (
                          <button
                            type="button"
                            className="btn-danger px-3 py-1.5 text-xs"
                            disabled={isDeleting}
                            onClick={() => requestDelete(user)}
                          >
                            Удалить
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      ) : null}

      {pendingDelete ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={closeDeleteDialog}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-admin-title"
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="delete-admin-title"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Удалить админа?
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Удалить учётную запись{" "}
              <span className="font-medium text-slate-800 dark:text-slate-100">
                {pendingDelete.email}
              </span>
              ? Это действие нельзя отменить.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="btn-secondary"
                disabled={isDeleting}
                onClick={closeDeleteDialog}
              >
                Отмена
              </button>
              <button
                type="button"
                className="btn-danger"
                disabled={isDeleting}
                onClick={() => void confirmDelete()}
              >
                {isDeleting ? "Удаление…" : "Удалить"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
