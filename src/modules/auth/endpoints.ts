import { getApiUrl } from "@/shared/api";

/**
 * Build absolute URL for an auth API path from env.
 * Accepts a full URL or a path relative to API_URL.
 */
function resolveAuthEndpoint(
  envValue: string | undefined,
  fallbackPath: string
): string {
  const raw = (envValue ?? fallbackPath).trim();
  if (!raw) return `${getApiUrl()}${fallbackPath}`;

  if (/^https?:\/\//i.test(raw)) {
    return raw.replace(/\/$/, "");
  }

  const path = raw.startsWith("/") ? raw : `/${raw}`;
  return `${getApiUrl()}${path}`;
}

/** POST login — from AUTH_LOGIN_URL or AUTH_LOGIN_PATH */
export function getAuthLoginUrl(): string {
  return resolveAuthEndpoint(
    process.env.AUTH_LOGIN_URL ?? process.env.AUTH_LOGIN_PATH,
    "/api/auth/login"
  );
}
