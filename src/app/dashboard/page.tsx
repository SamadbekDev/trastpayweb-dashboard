"use client";

import { SectionsOverview, EmptySectionsSkeleton } from "@/modules/sections";
import { useContentState } from "@/modules/content";

export default function DashboardHomePage() {
  const { loading, backendAvailable, content } = useContentState();

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  return <SectionsOverview />;
}
