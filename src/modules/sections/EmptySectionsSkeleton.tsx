"use client";

import { SectionBar } from "./primitives";

/** Loading placeholder shown until the draft is loaded. */
export function EmptySectionsSkeleton() {
  return (
    <div
      className="mx-auto max-w-6xl animate-pulse space-y-6"
      aria-busy="true"
      aria-label="Загрузка…"
    >
      <div className="space-y-2">
        <SectionBar className="h-3 w-32" />
        <SectionBar className="h-7 w-64" />
        <SectionBar className="h-4 w-96 max-w-full" />
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="grid min-h-[240px] gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <SectionBar className="h-4 w-40" />
              <SectionBar className="h-10 w-full rounded-lg" />
              <SectionBar className="h-4 w-32" />
              <SectionBar className="h-10 w-full rounded-lg" />
              <SectionBar className="h-4 w-36" />
              <SectionBar className="h-20 w-full rounded-lg" />
            </div>
            <SectionBar className="h-full min-h-[200px] w-full rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
