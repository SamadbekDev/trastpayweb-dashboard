"use client";

import { useContent, fromPlain } from "@/modules/content";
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
  phone: "",
  helpline: "",
  inn: "",
});

/** "" → undefined: an office without coordinates is listed but not put on the map. */
const coord = (raw: string): number | undefined => {
  if (!raw.trim()) return undefined;
  const n = Number(raw.replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
};

/**
 * The one list of offices and ATMs: the map and directory of /filialy, the
 * «Офисы и банкоматы» block of every product page, /kontakty and the office
 * count in the home hero all read it.
 */
export function OfficesSection() {
  const { content, setContent } = useContent();
  const section: OfficesPageConfig = content.officesPage ?? { locations: [] };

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

  const offices = section.locations.filter((l) => l.type === "office").length;
  const pinned = section.locations.filter(
    (l) => l.lat !== undefined && l.lng !== undefined
  ).length;

  return (
    <SectionFrame title="Офисы и банкоматы">
      <p className="mb-4 text-sm text-slate-500">
        Офисов: {offices} · банкоматов: {section.locations.length - offices} · на
        карте: {pinned}. Точка без координат показывается в справочнике, но не на
        карте.
      </p>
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
              <DynamicField label="Широта (lat), необязательно">
                <input
                  type="number"
                  step="any"
                  className="field text-sm"
                  value={loc.lat ?? ""}
                  placeholder="41.3111"
                  onChange={(e) =>
                    updateLocation(loc.id, { lat: coord(e.target.value) })
                  }
                />
              </DynamicField>
              <DynamicField label="Долгота (lng), необязательно">
                <input
                  type="number"
                  step="any"
                  className="field text-sm"
                  value={loc.lng ?? ""}
                  placeholder="69.2797"
                  onChange={(e) =>
                    updateLocation(loc.id, { lng: coord(e.target.value) })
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
            {loc.type === "office" ? (
              <div className="grid gap-2 sm:grid-cols-3">
                <DynamicField label="Телефон">
                  <input
                    className="field text-sm"
                    value={loc.phone ?? ""}
                    onChange={(e) => updateLocation(loc.id, { phone: e.target.value })}
                  />
                </DynamicField>
                <DynamicField label="Телефон доверия">
                  <input
                    className="field text-sm"
                    value={loc.helpline ?? ""}
                    onChange={(e) =>
                      updateLocation(loc.id, { helpline: e.target.value })
                    }
                  />
                </DynamicField>
                <DynamicField label="ИНН">
                  <input
                    className="field text-sm"
                    value={loc.inn ?? ""}
                    onChange={(e) => updateLocation(loc.id, { inn: e.target.value })}
                  />
                </DynamicField>
              </div>
            ) : null}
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
