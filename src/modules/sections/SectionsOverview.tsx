"use client";

import { SECTION_REGISTRY } from "./registry";

/** Full-page overview of every section (locked + editable). */
export function SectionsOverview() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {SECTION_REGISTRY.map(({ key, Component }) => (
        <Component key={key} />
      ))}
    </div>
  );
}
