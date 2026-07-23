import { siteContentSchema, type SiteContent } from "./types";

export type ContentMeta = {
  updatedAt?: string;
  updatedBy?: string;
  draftUpdatedAt?: string;
  draftUpdatedBy?: string;
  publishedUpdatedAt?: string;
  publishedUpdatedBy?: string;
  hasUnpublishedChanges?: boolean;
};

export type DraftResponse = {
  content: SiteContent;
  meta: ContentMeta;
};

function readError(data: unknown, fallback: string): string {
  if (data && typeof data === "object" && "error" in data) {
    const message = (data as { error?: unknown }).error;
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}

export function parseDraftResponse(data: unknown): DraftResponse {
  const payload = data as { content?: unknown; meta?: ContentMeta };
  const parsed = siteContentSchema.safeParse(payload.content);
  if (!parsed.success) {
    throw new Error("Некорректный формат контента с сервера");
  }
  return {
    content: parsed.data,
    meta: payload.meta ?? {},
  };
}

async function requestDraft(
  url: string,
  init?: RequestInit
): Promise<DraftResponse> {
  let res: Response;
  try {
    res = await fetch(url, {
      credentials: "same-origin",
      ...init,
    });
  } catch {
    throw new Error(
      "Backend недоступен. Запустите dashboard-api на порту 4000."
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) {
      throw new Error("Требуется авторизация");
    }
    if (res.status === 503 || res.status >= 500) {
      throw new Error(
        readError(
          data,
          "Backend недоступен. Запустите dashboard-api на порту 4000."
        )
      );
    }
    throw new Error(readError(data, "Ошибка запроса к API"));
  }
  return parseDraftResponse(data);
}

export function loadDraft(): Promise<DraftResponse> {
  return requestDraft("/api/content/draft");
}

export function saveDraftContent(content: SiteContent): Promise<DraftResponse> {
  return requestDraft("/api/content/draft", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
}

export function publishDraft(): Promise<DraftResponse> {
  return requestDraft("/api/content/publish", { method: "POST" });
}
