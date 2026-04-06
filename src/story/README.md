# `src/story/`

## `sections.ts`

- **`STORY_SECTIONS`** — массив `{ id, label }` в порядке **слева направо** в горизонтальной ленте.
- **`StorySectionId`** — union строковых литералов `id`.

### Инвариант

В DOM внутри корневого `<main>` (см. `StoryRootContext`) должно быть **ровно** столько элементов с атрибутом `data-story-section`, сколько записей в `STORY_SECTIONS`, и **в том же порядке** те же `id`.

Нарушение ломает подписи таймлайна, прогресс-точки и подсветку активной главы; в режиме разработки об этом пишет `assertStorySectionsMatchDom` в `StoryTimeline.tsx`.

### Как добавить главу

1. Добавить объект в `STORY_SECTIONS`.
2. Вставить слайд в `StoryContent.tsx` (или в эквивалентное место) с тем же `id` в `data-story-section`, не ломая порядок относительно соседей.

См. также: [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md).
