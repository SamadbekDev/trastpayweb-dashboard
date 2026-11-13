import { redirectToLoginOnUnauthorized } from "@/modules/auth/unauthorized";
import type { AuditListParams, AuditListResponse } from "./types";

type ApiErrorBody = {
  error?: string;
  message?: string | string[];
};

function readApiError(data: ApiErrorBody, fallback: string): string {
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

export async function listAuditLogs(
  params: AuditListParams = {}
): Promise<AuditListResponse> {
  const qs = new URLSearchParams();
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  if (params.action?.trim()) qs.set("action", params.action.trim());
  if (params.actor?.trim()) qs.set("actor", params.actor.trim());
  if (params.from?.trim()) qs.set("from", params.from.trim());
  if (params.to?.trim()) qs.set("to", params.to.trim());

  const query = qs.toString();
  const res = await fetch(query ? `/api/audit?${query}` : "/api/audit", {
    method: "GET",
    cache: "no-store",
  });
  await ensureAuthorized(res);
  const data = (await res.json().catch(() => ({}))) as
    | AuditListResponse
    | ApiErrorBody;

  if (!res.ok) {
    throw new Error(
      readApiError(data as ApiErrorBody, "Не удалось загрузить журнал аудита")
    );
  }

  const body = data as AuditListResponse;
  if (!Array.isArray(body.items)) {
    throw new Error("Некорректный ответ сервера");
  }

  return body;
}
