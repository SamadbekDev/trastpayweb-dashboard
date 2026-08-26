"use client";

import { useContent, useDisplayL } from "@/modules/content";
import { ColorPicker } from "./ColorPicker";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

export function MobileAppSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const m = content.mobileApp;

  return (
    <SectionFrame title={d(m.title)}>
      <div
        className="grid min-h-[300px] gap-4 rounded-xl p-4 lg:grid-cols-2"
        style={{ backgroundColor: m.backgroundColor }}
      >
        <div className="space-y-3">
          <LocalizedInput
            label="Title"
            className="field text-xl font-bold"
            value={m.title}
            onChange={(title) =>
              setContent({
                ...content,
                mobileApp: { ...m, title },
              })
            }
          />
          <LocalizedInput
            label="Promo Text"
            className="field min-h-[70px]"
            multiline
            value={m.promoText}
            onChange={(promoText) =>
              setContent({
                ...content,
                mobileApp: { ...m, promoText },
              })
            }
          />
          <DynamicField label="Background Color">
            <ColorPicker
              value={m.backgroundColor}
              onChange={(backgroundColor) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, backgroundColor },
                })
              }
            />
          </DynamicField>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="space-y-2">
              <LocalizedInput
                label="Android button"
                value={m.androidButtonText}
                onChange={(androidButtonText) =>
                  setContent({
                    ...content,
                    mobileApp: { ...m, androidButtonText },
                  })
                }
              />
              <DynamicField label="Android link">
                <input
                  className="field"
                  value={m.androidHref ?? ""}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      mobileApp: { ...m, androidHref: e.target.value },
                    })
                  }
                  placeholder="https://…"
                />
              </DynamicField>
            </div>
            <div className="space-y-2">
              <LocalizedInput
                label="iOS button"
                value={m.iosButtonText}
                onChange={(iosButtonText) =>
                  setContent({
                    ...content,
                    mobileApp: { ...m, iosButtonText },
                  })
                }
              />
              <DynamicField label="iOS link">
                <input
                  className="field"
                  value={m.iosHref ?? ""}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      mobileApp: { ...m, iosHref: e.target.value },
                    })
                  }
                  placeholder="https://…"
                />
              </DynamicField>
            </div>
          </div>
          <SectionImage
            className="h-16 w-16"
            label="App Icon"
            src={m.icon}
            onChange={(icon) =>
              setContent({ ...content, mobileApp: { ...m, icon } })
            }
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {m.mockups.map((url, idx) => (
            <div key={idx}>
              <SectionImage
                className="mb-2 h-48"
                label={`Mockup ${idx + 1}`}
                src={url}
                onChange={(next) => {
                  const mockups = [...m.mockups];
                  mockups[idx] = next;
                  setContent({ ...content, mobileApp: { ...m, mockups } });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
