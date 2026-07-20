"use client";

import { useContent } from "../ContentProvider";
import { ColorPicker } from "../ui/ColorPicker";
import {
  DynamicField,
  SkeletonImage,
  SkeletonSection,
} from "./SkeletonPrimitives";

export function HeroSkeleton() {
  const { content, setContent } = useContent();
  const hero = content.hero;

  function patch(p: Partial<typeof hero>) {
    setContent({ ...content, hero: { ...hero, ...p } });
  }

  return (
    <SkeletonSection title={hero.title || "Hero"}>
      <div className="grid min-h-[340px] gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center gap-4">
          <DynamicField label="Large Headline Text">
            <input
              className="field text-lg font-semibold"
              value={hero.title}
              onChange={(e) => patch({ title: e.target.value })}
            />
          </DynamicField>
          <DynamicField label="Sub-headline / Highlight">
            <input
              className="field"
              value={hero.highlightText}
              onChange={(e) => patch({ highlightText: e.target.value })}
            />
          </DynamicField>
          <div className="grid gap-3 sm:grid-cols-2">
            <DynamicField label="Button Text">
              <input
                className="field"
                value={hero.buttonText}
                onChange={(e) => patch({ buttonText: e.target.value })}
              />
            </DynamicField>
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
          <SkeletonImage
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
    </SkeletonSection>
  );
}
