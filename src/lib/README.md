# `src/lib/`

## `memoriesApi.ts`

Тонкий клиент REST:

- **`fetchMemories()`** — `GET /api/memories`
- **`postMemory(text)`** — `POST /api/memories` с телом `{ text }`

База URL: **`import.meta.env.VITE_API_BASE`** (без завершающего слэша), иначе запросы идут на тот же origin (в dev через Vite proxy на Express).

Маппинг строк БД → тип `CityMemory`: **`toCityMemory`**.

Серверная часть и схема таблицы: [server/README.md](../../server/README.md).
