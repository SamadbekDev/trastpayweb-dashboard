"use client";

import { SectionBar, SectionFrame } from "./primitives";

/** Locked: deposit calculator UI is not editable via CMS. */
export function DepositCalculatorSection() {
  return (
    <SectionFrame title="Калькулятор вклада" locked>
      <div className="grid min-h-[300px] gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl bg-white/70 p-4 ring-1 ring-slate-200">
          <SectionBar className="h-4 w-40" />
          <SectionBar className="h-10 w-full rounded-lg" />
          <SectionBar className="h-10 w-full rounded-lg" />
          <SectionBar className="h-10 w-full rounded-lg" />
          <SectionBar className="h-8 w-48 rounded-lg" />
        </div>
        <div className="space-y-3 rounded-xl bg-white/70 p-4 ring-1 ring-slate-200">
          <SectionBar className="h-4 w-56" />
          <SectionBar className="h-12 w-3/4 rounded-lg" />
          <SectionBar className="h-10 w-full rounded-lg" />
          <SectionBar className="h-12 w-full rounded-xl" />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Калькулятор вклада заблокирован — функционал и тексты формы не меняются
        через дашборд.
      </p>
    </SectionFrame>
  );
}
