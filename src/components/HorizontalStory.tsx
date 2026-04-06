import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)
import { useStoryRoot } from '../context/StoryRootContext'
import { useStoryNavStore } from '../store/useStoryNavStore'

function getScrollElement(): HTMLElement {
  return (document.scrollingElement ?? document.documentElement) as HTMLElement
}

type HorizontalStoryProps = {
  children: React.ReactNode
}

export function HorizontalStory({ children }: HorizontalStoryProps) {
  const { setStoryRoot } = useStoryRoot()
  const setScrollProgress = useStoryNavStore((s) => s.setScrollProgress)

  useEffect(() => {
    const scrollEl = getScrollElement()

    const syncProgress = () => {
      const max = scrollEl.scrollWidth - scrollEl.clientWidth
      setScrollProgress(max > 0 ? scrollEl.scrollLeft / max : 0)
    }

    const onWheel = (e: WheelEvent) => {
      const max = scrollEl.scrollWidth - scrollEl.clientWidth
      if (max <= 0) return
      if (e.shiftKey) return
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return

      e.preventDefault()
      scrollEl.scrollLeft += e.deltaY
    }

    window.addEventListener('scroll', syncProgress, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: false })
    const onResize = () => {
      syncProgress()
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)
    syncProgress()
    requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      window.removeEventListener('scroll', syncProgress)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onResize)
    }
  }, [setScrollProgress])

  return (
    <main
      ref={setStoryRoot}
      className="flex h-dvh min-h-[900px] w-max min-w-full flex-row bg-zinc-950 text-zinc-100"
    >
      {children}
    </main>
  )
}
