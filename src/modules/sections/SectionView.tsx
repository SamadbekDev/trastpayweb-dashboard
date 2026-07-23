"use client";

import { getSection } from "./registry";

/** Renders one section by key (used by /dashboard/[section]). */
export function SectionView({ sectionKey }: { sectionKey: string }) {
  const section = getSection(sectionKey);
  if (!section) return null;
  const { Component } = section;
  return <Component />;
}
