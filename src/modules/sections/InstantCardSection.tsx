"use client";

import { useContent } from "@/modules/content";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

export function InstantCardSection() {
  const { content, setContent } = useContent();
  const section = content.instantCard;

  return (
    <SectionFrame title={section.title}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <DynamicField label="Title">
          <input
            className="field text-xl font-bold"
            value={section.title}
            onChange={(e) =>
              setContent({
                ...content,
                instantCard: { ...section, title: e.target.value },
              })
            }
          />
        </DynamicField>
        <DynamicField label="Subtitle">
          <input
            className="field"
            value={section.subtitle}
            onChange={(e) =>
              setContent({
                ...content,
                instantCard: { ...section, subtitle: e.target.value },
              })
            }
          />
        </DynamicField>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <SectionImage
            className="mb-3 h-48"
            label="Card Image"
            src={section.image}
            onChange={(image) =>
              setContent({
                ...content,
                instantCard: { ...section, image },
              })
            }
          />
          <input
            className="field"
            value={section.image}
            onChange={(e) =>
              setContent({
                ...content,
                instantCard: { ...section, image: e.target.value },
              })
            }
            placeholder="Image URL"
          />
        </div>
        <div className="space-y-3">
          {section.features.map((f) => (
            <div
              key={f.id}
              className="rounded-xl bg-white p-3 ring-1 ring-slate-200"
            >
              <input
                className="field mb-2 font-semibold"
                value={f.title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    instantCard: {
                      ...section,
                      features: section.features.map((x) =>
                        x.id === f.id ? { ...x, title: e.target.value } : x
                      ),
                    },
                  })
                }
              />
              <textarea
                className="field min-h-[60px] text-sm"
                value={f.description}
                onChange={(e) =>
                  setContent({
                    ...content,
                    instantCard: {
                      ...section,
                      features: section.features.map((x) =>
                        x.id === f.id
                          ? { ...x, description: e.target.value }
                          : x
                      ),
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
