"use client";

import { useContent } from "@/modules/content";
import { DynamicField, SectionFrame } from "./primitives";

export function DepositStepsSection() {
  const { content, setContent } = useContent();
  const section = content.depositSteps;

  return (
    <SectionFrame title={section.title}>
      <DynamicField label="Section Title">
        <input
          className="field text-xl font-bold"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              depositSteps: { ...section, title: e.target.value },
            })
          }
        />
      </DynamicField>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {section.steps.map((step) => (
          <div
            key={step.id}
            className="min-h-[160px] rounded-xl bg-white p-4 ring-1 ring-slate-200"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">
              {step.number}
            </div>
            <DynamicField label="Step Text">
              <textarea
                className="field min-h-[80px] text-sm"
                value={step.text}
                onChange={(e) =>
                  setContent({
                    ...content,
                    depositSteps: {
                      ...section,
                      steps: section.steps.map((s) =>
                        s.id === step.id ? { ...s, text: e.target.value } : s
                      ),
                    },
                  })
                }
              />
            </DynamicField>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
