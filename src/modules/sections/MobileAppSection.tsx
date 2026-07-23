"use client";

import { useContent } from "@/modules/content";
import { ColorPicker } from "./ColorPicker";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

export function MobileAppSection() {
  const { content, setContent } = useContent();
  const m = content.mobileApp;

  return (
    <SectionFrame title={m.title}>
      <div
        className="grid min-h-[300px] gap-4 rounded-xl p-4 lg:grid-cols-2"
        style={{ backgroundColor: m.backgroundColor }}
      >
        <div className="space-y-3">
          <DynamicField label="Title">
            <input
              className="field text-xl font-bold"
              value={m.title}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, title: e.target.value },
                })
              }
            />
          </DynamicField>
          <DynamicField label="Promo Text">
            <textarea
              className="field min-h-[70px]"
              value={m.promoText}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, promoText: e.target.value },
                })
              }
            />
          </DynamicField>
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
            <input
              className="field"
              value={m.androidButtonText}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, androidButtonText: e.target.value },
                })
              }
            />
            <input
              className="field"
              value={m.iosButtonText}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, iosButtonText: e.target.value },
                })
              }
            />
          </div>
          <SectionImage
            className="h-28"
            label="App Icon"
            src={m.icon}
            onChange={(icon) =>
              setContent({ ...content, mobileApp: { ...m, icon } })
            }
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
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
