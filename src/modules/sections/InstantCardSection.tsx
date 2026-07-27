"use client";

import { useContent, useDisplayL } from "@/modules/content";
import { LocalizedInput } from "./LocalizedInput";
import { SectionFrame, SectionImage } from "./primitives";

export function InstantCardSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.instantCard;

  return (
    <SectionFrame title={d(section.title)}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <LocalizedInput
          label="Title"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) =>
            setContent({
              ...content,
              instantCard: { ...section, title },
            })
          }
        />
        <LocalizedInput
          label="Subtitle"
          value={section.subtitle}
          onChange={(subtitle) =>
            setContent({
              ...content,
              instantCard: { ...section, subtitle },
            })
          }
        />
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
              className="space-y-2 rounded-xl bg-white p-3 ring-1 ring-slate-200"
            >
              <LocalizedInput
                label="Feature title"
                className="field font-semibold"
                value={f.title}
                onChange={(title) =>
                  setContent({
                    ...content,
                    instantCard: {
                      ...section,
                      features: section.features.map((x) =>
                        x.id === f.id ? { ...x, title } : x
                      ),
                    },
                  })
                }
              />
              <LocalizedInput
                label="Feature description"
                className="field min-h-[60px] text-sm"
                multiline
                value={f.description}
                onChange={(description) =>
                  setContent({
                    ...content,
                    instantCard: {
                      ...section,
                      features: section.features.map((x) =>
                        x.id === f.id ? { ...x, description } : x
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
