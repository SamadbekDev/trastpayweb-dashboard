# Trastbank CMS Dashboard

Контент-дашборд в формате **скелета** (как wireframe): одинаковые секции, сохранение в **draft**, publish у роли `publisher`.

Фронтенд (Next.js) работает через **dashboard-api** (NestJS + MongoDB).

## Важно

- **Шапка** — не редактируется
- **Калькулятор вклада** — не редактируется
- Редактируется всё **после шапки**, кроме калькулятора
- UI — skeleton-блоки фиксированной высоты (`min-h-[420px]`) с метками DYNAMIC

## Быстрый старт

### 1. API (dashboard-api)

```bash
cd dashboard-api
npm install
cp .env.example .env   # или используйте готовый .env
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

Сайт: http://localhost:3000

### 3. MongoDB

Оба сервиса используют одну базу: `mongodb://127.0.0.1:27017/trastbank-cms`

## Аккаунты

Пользователи создаются в `dashboard-api` при первом запуске (seed):

| Email | Password | Роль |
|-------|----------|------|
| maker@trastbank.local | maker123 | content_maker (только draft) |
| publisher@trastbank.local | publisher123 | publisher (+ Опубликовать) |

> Если в Mongo уже есть другие пользователи, используйте их или очистите коллекцию `users`.

## Переменные окружения (dashboard)

| Переменная | Описание |
|------------|----------|
| `API_URL` | Адрес dashboard-api (по умолчанию `http://localhost:4000`) |
| `NEXTAUTH_URL` | URL фронтенда |
| `NEXTAUTH_SECRET` | Секрет для сессий NextAuth |

## API

Фронтенд проксирует запросы в dashboard-api:

- `GET/PUT /api/content/draft` — черновик (auth)
- `GET /api/content/published` — для лендинга
- `POST /api/content/publish` — draft → published (publisher)
- `POST /api/upload` — изображения (в Mongo через API)
