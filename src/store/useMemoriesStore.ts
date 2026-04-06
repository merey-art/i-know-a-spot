import { create } from 'zustand'
import {
  fetchMemories as fetchMemoriesApi,
  postMemory as postMemoryApi,
} from '../lib/memoriesApi'
import type { CityMemory } from '../types/memory'

export type { CityMemory } from '../types/memory'

type MemoriesState = {
  cityMemories: CityMemory[]
  memoriesLoading: boolean
  memoriesError: string | null
  fetchMemories: () => Promise<void>
  addCityMemory: (text: string) => Promise<void>
}

export const useMemoriesStore = create<MemoriesState>((set, get) => ({
  cityMemories: [],
  memoriesLoading: false,
  memoriesError: null,

  fetchMemories: async () => {
    set({ memoriesLoading: true, memoriesError: null })
    try {
      const cityMemories = await fetchMemoriesApi()
      set({ cityMemories, memoriesLoading: false })
    } catch (e) {
      set({
        memoriesError: e instanceof Error ? e.message : 'Failed to load',
        memoriesLoading: false,
      })
    }
  },

  addCityMemory: async (text) => {
    const t = text.trim()
    if (!t) return
    const previous = get().cityMemories
    set({ memoriesError: null })
    try {
      const memory = await postMemoryApi(t)
      set({ cityMemories: [memory, ...previous] })
    } catch (e) {
      set({
        memoriesError: e instanceof Error ? e.message : 'Failed to save',
      })
      throw e
    }
  },
}))
