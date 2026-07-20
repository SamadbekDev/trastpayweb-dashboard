import { NextResponse } from "next/server";
import { getStatus } from "@/lib/content";
import { requireSession } from "@/lib/session";

export async function GET() {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const status = await getStatus();
    return NextResponse.json(status);
  } catch (error) {
    console.warn(error);
    return NextResponse.json({
      hasUnpublishedChanges: false,
      usingMockFallback: true,
    });
  }
}
