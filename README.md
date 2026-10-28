# Trastbank CMS Dashboard

Контент-дашборд: редактирование секций сайта, сохранение в **draft**, publish у роли `publisher`.

Фронтенд (Next.js) работает через **dashboard-api** (NestJS + MongoDB).

## Архитектура (modular)

```
Browser
  → modules/content (ContentProvider + content-client)
  → app/api/* (BFF proxy + auth)
  → shared/api (backendFetch)
  → dashboard-api (:4000)
  → MongoDB
```

| Модуль | Папка | Зачем |
|--------|--------|--------|
| **auth** | `src/modules/auth` | NextAuth + проверка сессии/ролей |
| **content** | `src/modules/content` | Черновик: load / save / publish |
| **sections** | `src/modules/sections` | UI секций + `registry.ts` |
| **shell** | `src/modules/shell` | Навбар, тулбар, layout CMS |
| **shared/api** | `src/shared/api` | HTTP к NestJS |

Секции описываются один раз в `modules/sections/registry.ts` — оттуда строятся навбар, overview и `/dashboard/[section]`.

## Важно

- **Шапка** — не редактируется
- **Калькулятор вклада** — не редактируется
- Редактируется всё **после шапки**, кроме калькулятора
- UI — блоки секций фиксированной высоты (`min-h-[420px]`) с метками DYNAMIC
- **Мультиязычность:** текстовые поля хранятся как `{ ru, uz, en }`. В редакторе у каждого поля мини-табы `RU | UZ | EN` (точка = нет перевода). Картинки, цвета и URL общие для всех языков. Старые draft со строками нормализуются в `{ ru: value, uz: "", en: "" }`.

## Быстрый старт

### 1. API (dashboard-api)

```bash
cd dashboard-api
npm install
cp .env.example .env
npm run start:dev
```

Сервер: http://localhost:4000

### 2. Dashboard (фронтенд)

```bash
cd dashboard
npm install
cp .env.example .env.local
npm run dev
```

Сайт: http://localhost:3003

### 3. MongoDB

База: `mongodb://127.0.0.1:27017/trastbank-cms`

## Аккаунты

| Email | Password | Роль |
|-------|----------|------|
| maker@trastbank.local | maker123 | content_maker (только draft) |
| publisher@trastbank.local | publisher123 | publisher (+ Опубликовать) |

## Переменные окружения (dashboard)

| Переменная | Описание |
|------------|----------|
| `API_URL` | Адрес dashboard-api (по умолчанию `http://localhost:4000`) |
| `AUTH_LOGIN_PATH` | Путь логина на backend относительно `API_URL` |
| `AUTH_LOGIN_URL` | Полный URL логина на backend (приоритетнее `AUTH_LOGIN_PATH`) |
| `NEXT_PUBLIC_AUTH_LOGIN_PATH` | URL логина в браузере (BFF, по умолчанию `/api/auth/login`) |
| `NEXTAUTH_URL` | URL фронтенда |
| `NEXTAUTH_SECRET` | Секрет для сессий NextAuth |

## API

- `GET/PUT /api/content/draft` — черновик (auth)
- `GET /api/content/published` — для лендинга
- `POST /api/content/publish` — draft → published (publisher)
- `POST /api/upload` — изображения
