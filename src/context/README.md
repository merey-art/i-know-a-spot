# `src/context/`

## `StoryRootContext.tsx`

- **`StoryRootProvider`** — оборачивает приложение в `App.tsx`.
- Хранит **`storyRoot`**: ссылка на DOM-узел `<main>` из `HorizontalStory` (через `ref={setStoryRoot}`).
- **`useStoryRoot()`** — вернуть `{ storyRoot, setStoryRoot }`. Вне провайдера бросает ошибку.

### Зачем

`StoryTimeline` смонтирован рядом с лентой, а не внутри `<main>`. Вместо глобального `document.querySelector('main')` таймлайн и любые будущие потребители берут **один** согласованный корень, к которому привязаны `[data-story-section]`.

При добавлении второй горизонтальной ленты понадобится либо второй контекст/провайдер, либо явный выбор «активной» истории — сейчас в приложении одна лента.

См. также: [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md).
