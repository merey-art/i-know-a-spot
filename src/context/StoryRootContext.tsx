import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type StoryRootContextValue = {
  storyRoot: HTMLElement | null
  setStoryRoot: (el: HTMLElement | null) => void
}

const StoryRootContext = createContext<StoryRootContextValue | null>(null)

export function StoryRootProvider({ children }: { children: ReactNode }) {
  const [storyRoot, setStoryRootState] = useState<HTMLElement | null>(null)
  const setStoryRoot = useCallback((el: HTMLElement | null) => {
    setStoryRootState(el)
  }, [])

  const value = useMemo(
    () => ({ storyRoot, setStoryRoot }),
    [storyRoot, setStoryRoot],
  )

  return (
    <StoryRootContext.Provider value={value}>{children}</StoryRootContext.Provider>
  )
}

export function useStoryRoot(): StoryRootContextValue {
  const ctx = useContext(StoryRootContext)
  if (!ctx) {
    throw new Error('useStoryRoot must be used within StoryRootProvider')
  }
  return ctx
}
