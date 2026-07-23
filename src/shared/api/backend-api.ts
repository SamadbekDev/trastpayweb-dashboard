export function getApiUrl(): string {
  return (process.env.API_URL ?? "http://localhost:4000").replace(/\/$/, "");
}

type BackendFetchInit = RequestInit & {
  accessToken?: string;
};

export async function backendFetch(
  path: string,
  init: BackendFetchInit = {}
): Promise<Response> {
  const { accessToken, headers: initHeaders, ...rest } = init;
  const headers = new Headers(initHeaders);

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return fetch(`${getApiUrl()}${path}`, {
    ...rest,
    headers,
  });
}

export async function backendJson<T = unknown>(
  path: string,
  init: BackendFetchInit = {}
): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await backendFetch(path, init);
  const data = (await res.json().catch(() => ({}))) as T;
  return { ok: res.ok, status: res.status, data };
}
