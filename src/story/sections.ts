/** Секции горизонтального сторителлинга — порядок = порядок слайдов в DOM. */
export const STORY_SECTIONS = [
  { id: 'intro', label: 'Intro' },
  { id: 'mental-map', label: 'Mental Map' },
  { id: 'layers', label: 'Layers of Time' },
  { id: 'space', label: 'Space & Breath' },
  { id: 'faces', label: 'Faces as Landscapes' },
  { id: 'realities', label: 'Multiple Realities' },
  { id: 'outro', label: 'Memories' },
] as const

export type StorySectionId = (typeof STORY_SECTIONS)[number]['id']
