# `src/components/`

Презентационные и интерактивные блоки истории. Где уместно — локальные `useRef` + GSAP `ScrollTrigger` с **`scroller: document.scrollingElement`** и **`horizontal: true`**.

| Компонент | Назначение |
|-----------|------------|
| **`HorizontalStory`** | `<main>` ленты, колёсико → горизонтальный скролл, синхронизация `scrollProgress`, `ref` → `StoryRootContext` |
| **`StoryTimeline`** | Фиксированная нижняя навигация, точки по секциям, прогресс-бар, GSAP scroll-to; зависит от `storyRoot` |
| **`HeroSlide`** | Первый кадр с фоном-картинкой; `data-story-section`; `sectionId: StorySectionId` |
| **`ScrollReveal`** | Появление блока при входе в горизонтальный кадр; экспорт `refreshScrollTriggers` |
| **`MentalMapGraphics`** | Интерактив/анимация «ментальной карты» на своём слайде |
| **`MemorySection`** | Финал: загрузка/отправка воспоминаний через `useMemoriesStore`, плавающие карточки |
| **`VideoJsPlayer`** | Обёртка над video.js (если используется на слайдах) |

Вспомогательные обёртки слайдов (`Slide`, `Chapter`) сейчас живут в `StoryContent.tsx`; при росте проекта их можно вынести сюда или в `story/`.

См. также: [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md).
