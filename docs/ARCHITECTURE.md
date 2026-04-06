# Архитектура проекта (interactive documentary)

Документ для разработчиков и ИИ-агентов: как устроен «I Know a Spot», куда смотреть при изменениях и какие инварианты нельзя ломать.

## Назначение

Одностраничный **интерактивный документальный** опыт: горизонтальный скролл по главам (слайдам), нижний таймлайн с навигацией, анимации по скроллу (GSAP ScrollTrigger), в финале — секция общих «воспоминаний» города с API на SQLite.

Маршрутизация по URL отсутствует: вся история в одной горизонтальной ленте.

## Стек

| Слой | Технологии |
|------|------------|
| UI | React 19, TypeScript, Tailwind 4 (Vite plugin) |
| Анимации | GSAP 3, плагины ScrollTrigger, ScrollToPlugin |
| Состояние | Zustand (два независимых стора) |
| Сборка | Vite 6 |
| Бэкенд (опционально) | Node, Express 5, better-sqlite3 |

## Высокоуровневая схема

```mermaid
flowchart TB
  subgraph client [Клиент Vite]
    App[App.tsx]
    Provider[StoryRootProvider]
    Timeline[StoryTimeline]
    HS[HorizontalStory main ref]
    Content[StoryContent + слайды]
    App --> Provider
    Provider --> Timeline
    Provider --> HS
    HS --> Content
  end

  subgraph state [Zustand]
    Nav[useStoryNavStore]
    Mem[useMemoriesStore]
  end

  HS --> Nav
  Timeline --> Nav
  Timeline --> Provider
  MemSection[MemorySection] --> Mem
  Mem --> APIClient[lib/memoriesApi]
  APIClient --> Proxy[/api Vite proxy/]
  Proxy --> Server[server/index.js]
```

## Сквозные потоки

### Горизонтальный скролл

- Контейнер истории — элемент `<main>` в `HorizontalStory`: лента слайдов в `flex-row`, ширина суммарная больше вьюпорта.
- Прокрутка идёт по **document / `document.scrollingElement`** (ось X), а не по внутреннему `overflow` у `main`.
- Колёсико мыши перехватывается и транслируется в `scrollLeft` (см. `HorizontalStory`).

### Связь таймлайна и ленты

1. `HorizontalStory` вешает `ref={setStoryRoot}` на `<main>`; `StoryRootContext` отдаёт `storyRoot` потомкам.
2. `StoryTimeline` **не** ищет `document.querySelector('main')`: только `storyRoot` из контекста — явный корень сценария.
3. Прогресс полосы: `useStoryNavStore.scrollProgress` (0…1), обновляется из `HorizontalStory` при скролле.
4. Активная глава: индекс по позиции центра вьюпорта относительно узлов `[data-story-section]` внутри `storyRoot`.
5. Клик по точке таймлайна: GSAP `scrollTo` по горизонтали к центру нужного слайда.

### Реестр секций

- Единый порядок и `id` задаются в `src/story/sections.ts` (`STORY_SECTIONS`, тип `StorySectionId`).
- Каждый слайд должен иметь **`data-story-section={id}`** и тот же порядок в DOM, что и массив.
- В dev при монтировании `storyRoot` выполняется проверка: число узлов и порядок `id` совпадают с `STORY_SECTIONS` (см. `StoryTimeline` → `assertStorySectionsMatchDom`). Несоответствие — только `console.error`.

### Анимации GSAP

- Подключение плагинов дублируется в модулях, где создаются триггеры (типично для GSAP); общий скроллер берётся через локальный `getScroller()` → `document.scrollingElement`.
- Горизонтальный режим: `horizontal: true`, `scroller: getScroller()` в опциях ScrollTrigger.
- `ScrollReveal` и `HeroSlide` привязывают триггеры к своим узлам; после динамического контента иногда вызывается `refreshScrollTriggers()` / `ScrollTrigger.refresh()` (см. `MemorySection`).

## Состояние (Zustand)

| Store | Файл | Ответственность |
|-------|------|-----------------|
| Навигация по истории | `useStoryNavStore.ts` | `scrollProgress`, `activeSectionIndex`, сеттеры |
| Воспоминания | `useMemoriesStore.ts` | список, загрузка/ошибка, `addCityMemory` |

Сторы разделены намеренно: меньше лишних подписок и проще расширять сюжет без смешивания с API.

## API воспоминаний

- Клиент: `src/lib/memoriesApi.ts` — `fetch` к `/api/memories`; базовый URL можно задать `VITE_API_BASE` (иначе относительные пути).
- Dev: `vite.config.ts` проксирует `/api` → `http://localhost:8787`.
- Сервер: `server/index.js`, БД `data/memories.db` (или `DB_PATH`). Запуск: `npm run server` или `npm run dev:full` (concurrently Vite + API).

Подробности инвариантов API — в `server/README.md`.

## Точки входа для агента

| Задача | Куда смотреть |
|--------|----------------|
| Новая глава / порядок | `story/sections.ts`, `StoryContent.tsx`, `HeroSlide` / `Slide` |
| Таймлайн или скролл | `StoryTimeline.tsx`, `HorizontalStory.tsx` |
| Реф корня ленты | `context/StoryRootContext.tsx`, `App.tsx` |
| Тексты и композиция слайдов | `StoryContent.tsx` |
| Интерактив на слайде | `components/*` |
| Общие заметки пользователей | `MemorySection.tsx`, `useMemoriesStore`, `lib/memoriesApi.ts`, `server/` |

## README по областям

- [`src/README.md`](../src/README.md) — карта каталога `src/`
- [`src/context/README.md`](../src/context/README.md)
- [`src/store/README.md`](../src/store/README.md)
- [`src/story/README.md`](../src/story/README.md)
- [`src/components/README.md`](../src/components/README.md)
- [`src/lib/README.md`](../src/lib/README.md)
- [`server/README.md`](../server/README.md)
