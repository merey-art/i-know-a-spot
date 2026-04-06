import { create } from 'zustand'

type StoryNavState = {
  scrollProgress: number
  setScrollProgress: (value: number) => void
  activeSectionIndex: number
  setActiveSectionIndex: (value: number) => void
}

export const useStoryNavStore = create<StoryNavState>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  activeSectionIndex: 0,
  setActiveSectionIndex: (activeSectionIndex) => set({ activeSectionIndex }),
}))
