import { redirectToLoginOnUnauthorized } from "@/modules/auth/unauthorized";

export type ApplicationStatus = "new" | "viewed" | "archived";

export type JobApplication = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  vacancyId: string | null;
  vacancyTitle: string | null;
  fileName: string | null;
  fileSize: number | null;
  status: ApplicationStatus;
  createdAt: string;
};

export type ApplicationsResponse = {
  items: JobApplication[];
  total: number;
  unread: number;
  page: number;
  limit: number;
};

type ApiErrorBody = { error?: string; message?: string | string[] };

async function request<T>(url: string, init: RequestInit, fallback: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store", ...init });
  if (res.status === 401) {
    await redirectToLoginOnUnauthorized();
    throw new Error("Требуется авторизация");
  }
  const data = (await res.json().catch(() => ({}))) as T & ApiErrorBody;
  if (!res.ok) {
    const msg = data.error || (Array.isArray(data.message) ? data.message.join(", ") : data.message);
    throw new Error(msg || fallback);
  }
  return data;
}

export function listApplications(params: { page: number; limit: number; status?: ApplicationStatus }) {
  const qs = new URLSearchParams({ page: String(params.page), limit: String(params.limit) });
  if (params.status) qs.set("status", params.status);
  return request<ApplicationsResponse>(`/api/applications?${qs}`, { method: "GET" }, "Не удалось загрузить резюме");
}

export function setApplicationStatus(id: string, status: ApplicationStatus) {
  return request(
    `/api/applications/${encodeURIComponent(id)}`,
    { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) },
    "Не удалось изменить статус"
  );
}

export function deleteApplication(id: string) {
  return request(`/api/applications/${encodeURIComponent(id)}`, { method: "DELETE" }, "Не удалось удалить резюме");
}

export const applicationFileUrl = (id: string) => `/api/applications/${encodeURIComponent(id)}/file`;
