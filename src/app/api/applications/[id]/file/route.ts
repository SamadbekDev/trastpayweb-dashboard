import { NextRequest, NextResponse } from "next/server";
import { backendFetch } from "@/shared/api";
import { apiUnavailable, requireEditor } from "@/modules/applications/route-auth";

export const dynamic = "force-dynamic";

/** Downloads the attached CV (the API only serves it with a token). */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await requireEditor();
  if ("error" in auth && auth.error) return auth.error;

  try {
    const res = await backendFetch(
      `/api/applications/${encodeURIComponent(params.id)}/file`,
      { accessToken: auth.session!.accessToken, cache: "no-store" }
    );
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return NextResponse.json(data, { status: res.status });
    }
    const headers = new Headers();
    for (const name of ["content-type", "content-length", "content-disposition"]) {
      const value = res.headers.get(name);
      if (value) headers.set(name, value);
    }
    headers.set("cache-control", "private, no-store");
    headers.set("x-content-type-options", "nosniff");
    return new NextResponse(res.body, { status: 200, headers });
  } catch (error) {
    return apiUnavailable("api/applications/:id/file GET", error);
  }
}
