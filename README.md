# Trastbank CMS Dashboard

Контент-дашборд в формате **скелета** (как wireframe): одинаковые секции, сохранение в **draft** (MongoDB), publish у роли `publisher`.

## Важно

- **Шапка** — не редактируется
- **Калькулятор вклада** — не редактируется
- Редактируется всё **после шапки**, кроме калькулятора
- UI — skeleton-блоки фиксированной высоты (`min-h-[420px]`) с метками DYNAMIC

## Быстрый старт

1. `npm install`
2. `.env.local` (см. `.env.example`)
3. MongoDB: `mongodb://127.0.0.1:27017/trastbank-cms`
4. `npm run dev` → http://localhost:3000

Без Mongo — mock на чтение; сохранение вернёт 503.

## Аккаунты

| Email | Password | Роль |
|-------|----------|------|
| maker@trastbank.local | maker123 | content_maker (только draft) |
| publisher@trastbank.local | publisher123 | publisher (+ Опубликовать) |

## API

- `GET/PUT /api/content/draft` — черновик (auth)
- `GET /api/content/published` — для лендинга
- `POST /api/content/publish` — draft → published (publisher)
- `POST /api/upload` — изображения

Seed из `src/data/mock-content.ts` при пустой Mongo.
