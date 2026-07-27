"use client";

import { useContent, useDisplayL } from "@/modules/content";
import { LocalizedInput } from "./LocalizedInput";
import { SectionFrame } from "./primitives";

export function DepositStepsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.depositSteps;

  return (
    <SectionFrame title={d(section.title)}>
      <LocalizedInput
        label="Section Title"
        className="field text-xl font-bold"
        value={section.title}
        onChange={(title) =>
          setContent({
            ...content,
            depositSteps: { ...section, title },
          })
        }
      />
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {section.steps.map((step) => (
          <div
            key={step.id}
            className="min-h-[160px] rounded-xl bg-white p-4 ring-1 ring-slate-200"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">
              {step.number}
            </div>
            <LocalizedInput
              label="Step Text"
              className="field min-h-[80px] text-sm"
              multiline
              value={step.text}
              onChange={(text) =>
                setContent({
                  ...content,
                  depositSteps: {
                    ...section,
                    steps: section.steps.map((s) =>
                      s.id === step.id ? { ...s, text } : s
                    ),
                  },
                })
              }
            />
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
