# Каталог `src/`

Клиентское приложение (Vite + React + TypeScript).

| Файл / папка | Роль |
|--------------|------|
| `main.tsx` | Точка входа, `StrictMode`, `index.css` |
| `App.tsx` | Корневой layout: `StoryRootProvider`, `StoryTimeline`, обёртка, `HorizontalStory`, `StoryContent` |
| `StoryContent.tsx` | Разметка всех глав (слайдов); порядок и `data-story-section` должны совпадать с `story/sections.ts` |
| `index.css` | Глобальные стили, Tailwind |
| **`context/`** | React-контекст корня горизонтальной ленты (`<main>`) |
| **`store/`** | Zustand: навигация по истории и воспоминания |
| **`story/`** | Реестр секций `STORY_SECTIONS` |
| **`components/`** | UI и GSAP-логика слайдов, таймлайна, плеера |
| **`lib/`** | HTTP-клиент к `/api/memories` |
| **`types/`** | Общие типы (например `CityMemory`) |
| `vite-env.d.ts` | Типы Vite (`import.meta.env`) |

Общая архитектура: [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md).
