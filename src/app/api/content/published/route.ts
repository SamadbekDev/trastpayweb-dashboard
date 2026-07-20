import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";
import { mockContent } from "@/data/mock-content";

export const dynamic = "force-dynamic";

/** Public endpoint for the landing site — returns published content only */
export async function GET() {
  try {
    const published = await getContent("published");
    return NextResponse.json({
      content: published.content,
      meta: {
        updatedAt: published.updatedAt.toISOString(),
        updatedBy: published.updatedBy,
      },
    });
  } catch (error) {
    console.warn("MongoDB unavailable, returning mock published:", error);
    return NextResponse.json({
      content: mockContent,
      meta: {
        updatedAt: new Date().toISOString(),
        updatedBy: "mock",
        usingMockFallback: true,
      },
    });
  }
}
