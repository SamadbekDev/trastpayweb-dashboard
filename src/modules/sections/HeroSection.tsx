"use client";

import { useContent, useDisplayL } from "@/modules/content";
import { ColorPicker } from "./ColorPicker";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function HeroSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const hero = content.hero;

  function patch(p: Partial<typeof hero>) {
    setContent({ ...content, hero: { ...hero, ...p } });
  }

  return (
    <SectionFrame title={d(hero.title) || "Hero"}>
      <div className="grid min-h-[340px] gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center gap-4">
          <LocalizedInput
            label="Large Headline Text"
            className="field text-lg font-semibold"
            value={hero.title}
            onChange={(title) => patch({ title })}
          />
          <LocalizedInput
            label="Sub-headline / Highlight"
            value={hero.highlightText}
            onChange={(highlightText) => patch({ highlightText })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <LocalizedInput
              label="Button Text"
              value={hero.buttonText}
              onChange={(buttonText) => patch({ buttonText })}
            />
            <DynamicField label="Dynamic URL Link">
              <input
                className="field"
                value={hero.buttonHref ?? ""}
                onChange={(e) => patch({ buttonHref: e.target.value })}
              />
            </DynamicField>
          </div>
          <DynamicField label="Background Color">
            <ColorPicker
              value={hero.backgroundColor}
              onChange={(backgroundColor) => patch({ backgroundColor })}
            />
          </DynamicField>
        </div>
        <div className="flex flex-col gap-3">
          <SectionImage
            className="min-h-[220px] flex-1"
            label="3D Illustration / Graphic Image"
            src={hero.image}
            onChange={(image) => patch({ image })}
          />
          <DynamicField label="Image URL">
            <input
              className="field"
              value={hero.image}
              onChange={(e) => patch({ image: e.target.value })}
              placeholder="URL или drop / клик выше"
            />
          </DynamicField>
        </div>
      </div>
    </SectionFrame>
  );
}
