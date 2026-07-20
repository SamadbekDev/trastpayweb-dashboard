"use client";

import { useContent } from "../ContentProvider";
import { ImageUpload } from "../ui/ImageUpload";
import { CardListEditor } from "../ui/CardListEditor";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ServicesEditor() {
  const { content, setContent } = useContent();
  const s = content.services;

  function patch(p: Partial<typeof s>) {
    setContent({ ...content, services: { ...s, ...p } });
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="label">Заголовок секции</label>
        <input
          className="field"
          value={s.title}
          onChange={(e) => patch({ title: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Заголовок курсов</label>
        <input
          className="field"
          value={s.ratesTitle}
          onChange={(e) => patch({ ratesTitle: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Dropdown курсов</label>
        <input
          className="field"
          value={s.ratesDropdownLabel}
          onChange={(e) => patch({ ratesDropdownLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Ссылка «Больше валют»</label>
        <input
          className="field"
          value={s.moreCurrenciesText}
          onChange={(e) => patch({ moreCurrenciesText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Дисклеймер</label>
        <textarea
          className="field min-h-[70px]"
          value={s.ratesDisclaimer}
          onChange={(e) => patch({ ratesDisclaimer: e.target.value })}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Курсы валют</h3>
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patch({
                currencies: [
                  ...s.currencies,
                  {
                    id: uid(),
                    code: "XXX",
                    name: "Новая валюта",
                    sell: "0",
                    buy: "0",
                    flag: "",
                  },
                ],
              })
            }
          >
            + Добавить валюту
          </button>
        </div>
        {s.currencies.map((row) => (
          <div key={row.id} className="card-panel grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label">Код</label>
              <input
                className="field"
                value={row.code}
                onChange={(e) =>
                  patch({
                    currencies: s.currencies.map((c) =>
                      c.id === row.id ? { ...c, code: e.target.value } : c
                    ),
                  })
                }
              />
            </div>
            <div>
              <label className="label">Название</label>
              <input
                className="field"
                value={row.name}
                onChange={(e) =>
                  patch({
                    currencies: s.currencies.map((c) =>
                      c.id === row.id ? { ...c, name: e.target.value } : c
                    ),
                  })
                }
              />
            </div>
            <div>
              <label className="label">Продать</label>
              <input
                className="field"
                value={row.sell}
                onChange={(e) =>
                  patch({
                    currencies: s.currencies.map((c) =>
                      c.id === row.id ? { ...c, sell: e.target.value } : c
                    ),
                  })
                }
              />
            </div>
            <div>
              <label className="label">Купить</label>
              <input
                className="field"
                value={row.buy}
                onChange={(e) =>
                  patch({
                    currencies: s.currencies.map((c) =>
                      c.id === row.id ? { ...c, buy: e.target.value } : c
                    ),
                  })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <ImageUpload
                label="Флаг"
                value={row.flag}
                onChange={(flag) =>
                  patch({
                    currencies: s.currencies.map((c) =>
                      c.id === row.id ? { ...c, flag } : c
                    ),
                  })
                }
              />
            </div>
            <button
              type="button"
              className="btn-danger sm:col-span-2"
              onClick={() =>
                patch({
                  currencies: s.currencies.filter((c) => c.id !== row.id),
                })
              }
            >
              Удалить валюту
            </button>
          </div>
        ))}
      </div>

      <CardListEditor
        addLabel="Добавить сервис"
        fields={["title", "description", "image"]}
        items={s.cards.map((c) => ({
          id: c.id,
          title: c.title,
          description: c.description,
          image: c.icon,
        }))}
        onChange={(items) =>
          patch({
            cards: items.map((i) => ({
              id: i.id,
              title: i.title,
              description: i.description ?? "",
              icon: i.image ?? "",
            })),
          })
        }
      />
    </div>
  );
}
