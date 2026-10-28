import { redirectToLoginOnUnauthorized } from "@/modules/auth/unauthorized";
import type { AdminUser } from "./types";

type ApiErrorBody = {
  error?: string;
  message?: string | string[];
};

export function readApiError(data: ApiErrorBody, fallback: string): string {
  if (typeof data.error === "string" && data.error.trim()) return data.error;
  if (typeof data.message === "string" && data.message.trim()) return data.message;
  if (Array.isArray(data.message) && data.message.length) {
    return data.message.filter(Boolean).join(", ");
  }
  return fallback;
}

async function ensureAuthorized(res: Response): Promise<void> {
  if (res.status === 401) {
    await redirectToLoginOnUnauthorized();
    throw new Error("Требуется авторизация");
  }
}

/** Min 8 chars, at least one letter and one digit. */
export function validatePassword(password: string): string | null {
  if (password.length < 8) {
    return "Пароль должен быть не короче 8 символов";
  }
  if (!/[A-Za-zА-Яа-я]/.test(password)) {
    return "Пароль должен содержать хотя бы одну букву";
  }
  if (!/\d/.test(password)) {
    return "Пароль должен содержать хотя бы одну цифру";
  }
  return null;
}

export async function listUsers(): Promise<AdminUser[]> {
  const res = await fetch("/api/users", { method: "GET", cache: "no-store" });
  await ensureAuthorized(res);
  const data = (await res.json().catch(() => ({}))) as AdminUser[] | ApiErrorBody;

  if (!res.ok) {
    throw new Error(
      readApiError(data as ApiErrorBody, "Не удалось загрузить список админов")
    );
  }

  if (!Array.isArray(data)) {
    throw new Error("Некорректный ответ сервера");
  }

  return data;
}

export async function createUser(input: {
  email: string;
  password: string;
}): Promise<AdminUser> {
  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  await ensureAuthorized(res);
  const data = (await res.json().catch(() => ({}))) as AdminUser | ApiErrorBody;

  if (!res.ok) {
    throw new Error(
      readApiError(data as ApiErrorBody, "Не удалось создать админа")
    );
  }

  if (!data || typeof data !== "object" || !("id" in data)) {
    throw new Error("Некорректный ответ сервера");
  }

  return data as AdminUser;
}

export async function deleteUser(id: string): Promise<{ id: string }> {
  const res = await fetch(`/api/users/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  await ensureAuthorized(res);
  const data = (await res.json().catch(() => ({}))) as
    | { id: string }
    | ApiErrorBody;

  if (!res.ok) {
    throw new Error(
      readApiError(data as ApiErrorBody, "Не удалось удалить админа")
    );
  }

  if (!data || typeof data !== "object" || !("id" in data)) {
    throw new Error("Некорректный ответ сервера");
  }

  return data as { id: string };
}
