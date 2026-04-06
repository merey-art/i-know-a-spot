# `src/store/`

Два независимых Zustand-стора — навигация по документалке отделена от пользовательского контента API.

## `useStoryNavStore.ts`

- **`scrollProgress`** — доля горизонтального скролла 0…1 (обновляет `HorizontalStory`).
- **`activeSectionIndex`** — индекс активной главы по центру вьюпорта (обновляет `StoryTimeline`).
- Сеттеры без побочных эффектов вне React.

## `useMemoriesStore.ts`

- **`cityMemories`**, **`memoriesLoading`**, **`memoriesError`**.
- **`fetchMemories`**, **`addCityMemory`** — вызывают `lib/memoriesApi.ts`; при успешном POST новая запись в начало списка.

Новые глобальные домены (аудио, субтитры, флаги «просмотрено») лучше выносить в отдельные сторы или слайсы, а не сливать всё в один.

См. также: [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md).
