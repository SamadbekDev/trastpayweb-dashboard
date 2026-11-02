"use client";

import { FormEvent, useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import type { UserRole } from "@/modules/content/types";
import { validatePassword } from "@/modules/users";

/** Browser posts here — proxied to Nest via AUTH_LOGIN_PATH / API_URL. */
const AUTH_LOGIN_PATH =
  process.env.NEXT_PUBLIC_AUTH_LOGIN_PATH ?? "/api/auth/login";

type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
    mustChangePassword?: boolean;
  };
  error?: string;
  message?: string | string[];
};

type Step = "credentials" | "changePassword";

function readError(data: {
  error?: string;
  message?: string | string[];
}): string {
  if (typeof data.error === "string" && data.error.trim()) return data.error;
  if (typeof data.message === "string" && data.message.trim()) return data.message;
  if (Array.isArray(data.message) && data.message.length) {
    return data.message.filter(Boolean).join(", ");
  }
  return "Неверный email или пароль";
}

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pendingToken, setPendingToken] = useState<string | null>(null);
  const [pendingUser, setPendingUser] = useState<LoginResponse["user"] | null>(
    null
  );
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Login card is always light; keep html without `.dark` so `.field` stays white.
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains("dark");
    root.classList.remove("dark");
    root.style.colorScheme = "light";
    return () => {
      root.style.colorScheme = "";
      if (hadDark) root.classList.add("dark");
    };
  }, []);

  async function createSession(user: LoginResponse["user"], accessToken: string) {
    if (user.mustChangePassword === true) {
      throw new Error("Сначала нужно сменить временный пароль");
    }

    const sessionRes = await signIn("credentials", {
      email: user.email,
      userId: user.id,
      role: user.role,
      accessToken,
      mustChangePassword: "false",
      redirect: false,
    });

    if (sessionRes?.error) {
      throw new Error("Не удалось создать сессию");
    }

    router.push("/dashboard");
    router.refresh();
  }

  async function onCredentialsSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    setEmail(trimmedEmail);
    setPassword(trimmedPassword);

    try {
      const loginRes = await fetch(AUTH_LOGIN_PATH, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          password: trimmedPassword,
        }),
      });

      const data = (await loginRes.json().catch(() => ({}))) as LoginResponse;

      if (!loginRes.ok) {
        setError(readError(data));
        return;
      }

      if (!data.accessToken || !data.user?.id) {
        setError("Некорректный ответ сервера авторизации");
        return;
      }

      // Temporary password: stay on login page and ask for a new password.
      // Do NOT create a NextAuth session until change-password succeeds.
      if (data.user.mustChangePassword === true) {
        setPendingToken(data.accessToken);
        setPendingUser(data.user);
        setPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setStep("changePassword");
        return;
      }

      await createSession(data.user, data.accessToken);
    } catch {
      setError("Не удалось подключиться к серверу авторизации");
    } finally {
      setLoading(false);
    }
  }

  async function onChangePasswordSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const trimmedNew = newPassword.trim();
    const trimmedConfirm = confirmPassword.trim();

    const passwordError = validatePassword(trimmedNew);
    if (passwordError) {
      setError(passwordError);
      setLoading(false);
      return;
    }
    if (trimmedNew !== trimmedConfirm) {
      setError("Пароли не совпадают");
      setLoading(false);
      return;
    }
    if (!pendingToken || !pendingUser) {
      setError("Сессия смены пароля истекла. Войдите снова.");
      setStep("credentials");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${pendingToken}`,
        },
        body: JSON.stringify({ newPassword: trimmedNew }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string | string[];
      };

      if (!res.ok) {
        setError(readError(data) || "Не удалось сменить пароль");
        return;
      }

      await createSession(
        { ...pendingUser, mustChangePassword: false },
        pendingToken
      );
    } catch {
      setError("Не удалось подключиться к серверу авторизации");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Trastbank
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            {step === "credentials" ? "Вход в CMS" : "Новый пароль"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {step === "credentials"
              ? "Для контент-мейкеров. Изменения сохраняются в черновик."
              : "Временный пароль принят. Задайте постоянный пароль для входа."}
          </p>
        </div>

        {step === "credentials" ? (
          <form onSubmit={(e) => void onCredentialsSubmit(e)} className="space-y-4">
            <div>
              <label className="label text-slate-700 dark:text-slate-700">Email</label>
              <input
                type="email"
                className="field !border-slate-200 !bg-white !text-slate-900 dark:!border-slate-200 dark:!bg-white dark:!text-slate-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
              />
            </div>
            <div>
              <label className="label text-slate-700 dark:text-slate-700">Пароль</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="field pr-11 !border-slate-200 !bg-white !text-slate-900 dark:!border-slate-200 dark:!bg-white dark:!text-slate-900"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 transition hover:text-slate-700"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? "Вход…" : "Войти"}
            </button>
          </form>
        ) : (
          <form
            onSubmit={(e) => void onChangePasswordSubmit(e)}
            className="space-y-4"
          >
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="field !border-slate-200 !bg-slate-50 !text-slate-900 dark:!border-slate-200 dark:!bg-slate-50 dark:!text-slate-900"
                value={pendingUser?.email ?? email}
                disabled
                readOnly
              />
            </div>
            <div>
              <label className="label text-slate-700 dark:text-slate-700">Новый пароль</label>
              <input
                type="password"
                className="field !border-slate-200 !bg-white !text-slate-900 dark:!border-slate-200 dark:!bg-white dark:!text-slate-900"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                autoComplete="new-password"
                placeholder="мин. 8 символов, буква и цифра"
              />
            </div>
            <div>
              <label className="label text-slate-700 dark:text-slate-700">Подтвердите пароль</label>
              <input
                type="password"
                className="field !border-slate-200 !bg-white !text-slate-900 dark:!border-slate-200 dark:!bg-white dark:!text-slate-900"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
            </div>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? "Сохранение…" : "Установить пароль и войти"}
            </button>
            <button
              type="button"
              className="w-full text-sm text-slate-500 hover:text-slate-800"
              disabled={loading}
              onClick={() => {
                setStep("credentials");
                setPendingToken(null);
                setPendingUser(null);
                setNewPassword("");
                setConfirmPassword("");
                setError(null);
              }}
            >
              Назад ко входу
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}
