"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import type { OfficeLocation, OfficesPageConfig } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame } from "./primitives";

const emptyLocation = (): OfficeLocation => ({
  id: createItemId("loc"),
  type: "office",
  name: fromPlain(""),
  address: fromPlain(""),
  city: fromPlain("Ташкент"),
  hours: fromPlain("пн–пт: 09:00–17:00"),
  lat: 41.3111,
  lng: 69.2797,
});

export function OfficesSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section: OfficesPageConfig = content.officesPage ?? {
    officesTitle: fromPlain("Офисы банка и банкоматы"),
    defaultCity: fromPlain("Город Ташкент"),
    mapEmbedUrl: "",
    locations: [],
  };

  function patch(p: Partial<OfficesPageConfig>) {
    setContent({ ...content, officesPage: { ...section, ...p } });
  }

  function updateLocation(id: string, next: Partial<OfficeLocation>) {
    patch({
      locations: section.locations.map((loc) =>
        loc.id === id ? { ...loc, ...next } : loc
      ),
    });
  }

  return (
    <SectionFrame title={d(section.officesTitle) || "Офисы и банкоматы"}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <LocalizedInput
          label="Заголовок секции"
          className="field text-xl font-bold"
          value={section.officesTitle}
          onChange={(officesTitle) => patch({ officesTitle })}
        />
        <LocalizedInput
          label="Город по умолчанию"
          value={section.defaultCity}
          onChange={(defaultCity) => patch({ defaultCity })}
        />
        <DynamicField label="Ссылка на карту (запасная)">
          <input
            className="field"
            value={section.mapEmbedUrl || ""}
            onChange={(e) => patch({ mapEmbedUrl: e.target.value })}
            placeholder="https://..."
          />
        </DynamicField>
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Точки на карте
      </h3>
      <div className="grid gap-3">
        {section.locations.map((loc) => (
          <div
            key={loc.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <div className="grid gap-2 sm:grid-cols-3">
              <DynamicField label="Тип">
                <select
                  className="field text-sm"
                  value={loc.type}
                  onChange={(e) =>
                    updateLocation(loc.id, {
                      type: e.target.value as OfficeLocation["type"],
                    })
                  }
                >
                  <option value="office">Офис</option>
                  <option value="atm">Банкомат</option>
                </select>
              </DynamicField>
              <DynamicField label="Широта (lat)">
                <input
                  type="number"
                  step="any"
                  className="field text-sm"
                  value={loc.lat}
                  onChange={(e) =>
                    updateLocation(loc.id, {
                      lat: Number(e.target.value) || 0,
                    })
                  }
                />
              </DynamicField>
              <DynamicField label="Долгота (lng)">
                <input
                  type="number"
                  step="any"
                  className="field text-sm"
                  value={loc.lng}
                  onChange={(e) =>
                    updateLocation(loc.id, {
                      lng: Number(e.target.value) || 0,
                    })
                  }
                />
              </DynamicField>
            </div>
            <LocalizedInput
              label="Название"
              value={loc.name}
              onChange={(name) => updateLocation(loc.id, { name })}
            />
            <LocalizedInput
              label="Адрес"
              value={loc.address}
              onChange={(address) => updateLocation(loc.id, { address })}
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <LocalizedInput
                label="Город"
                value={loc.city}
                onChange={(city) => updateLocation(loc.id, { city })}
              />
              <LocalizedInput
                label="Часы работы"
                value={loc.hours}
                onChange={(hours) => updateLocation(loc.id, { hours })}
              />
            </div>
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                patch({
                  locations: section.locations.filter((l) => l.id !== loc.id),
                })
              }
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({ locations: [...section.locations, emptyLocation()] })
        }
      >
        + Точка
      </button>
    </SectionFrame>
  );
}
