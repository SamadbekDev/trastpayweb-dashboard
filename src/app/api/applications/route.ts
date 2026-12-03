import { NextRequest, NextResponse } from "next/server";
import { backendFetch } from "@/shared/api";
import { apiUnavailable, requireEditor } from "@/modules/applications/route-auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireEditor();
  if ("error" in auth && auth.error) return auth.error;

  try {
    const qs = request.nextUrl.searchParams.toString();
    const res = await backendFetch(
      qs ? `/api/applications?${qs}` : "/api/applications",
      { accessToken: auth.session!.accessToken, cache: "no-store" }
    );
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return apiUnavailable("api/applications GET", error);
  }
}
