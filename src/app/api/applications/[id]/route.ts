import { NextRequest, NextResponse } from "next/server";
import { backendFetch } from "@/shared/api";
import { apiUnavailable, requireEditor } from "@/modules/applications/route-auth";

export const dynamic = "force-dynamic";

type Ctx = { params: { id: string } };

async function forward(method: "PATCH" | "DELETE", id: string, body?: string) {
  const auth = await requireEditor();
  if ("error" in auth && auth.error) return auth.error;

  try {
    const res = await backendFetch(
      `/api/applications/${encodeURIComponent(id)}`,
      {
        method,
        accessToken: auth.session!.accessToken,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body,
      }
    );
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return apiUnavailable(`api/applications/:id ${method}`, error);
  }
}

export async function PATCH(request: NextRequest, { params }: Ctx) {
  return forward("PATCH", params.id, await request.text());
}

export async function DELETE(_request: NextRequest, { params }: Ctx) {
  return forward("DELETE", params.id);
}
