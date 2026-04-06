import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useLayoutEffect, useState } from 'react'
import { useStoryRoot } from '../context/StoryRootContext'
import { STORY_SECTIONS } from '../story/sections'
import { useStoryNavStore } from '../store/useStoryNavStore'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

function getScroller(): HTMLElement {
  return (document.scrollingElement ?? document.documentElement) as HTMLElement
}

function assertStorySectionsMatchDom(storyRoot: HTMLElement): void {
  if (!import.meta.env.DEV) return
  const nodes = storyRoot.querySelectorAll<HTMLElement>('[data-story-section]')
  if (nodes.length !== STORY_SECTIONS.length) {
    console.error(
      `[story] Expected ${STORY_SECTIONS.length} [data-story-section] nodes, found ${nodes.length}. Align STORY_SECTIONS with StoryContent order.`,
    )
  }
  STORY_SECTIONS.forEach((s, i) => {
    const id = nodes[i]?.dataset.storySection
    if (id !== s.id) {
      console.error(
        `[story] Section order mismatch at index ${i}: registry "${s.id}", DOM "${id ?? 'missing'}".`,
      )
    }
  })
}

function computeActiveSectionIndex(storyRoot: HTMLElement): number {
  const cx = window.innerWidth / 2
  const nodes = storyRoot.querySelectorAll<HTMLElement>('[data-story-section]')
  if (nodes.length === 0) return 0

  let best = 0
  let bestDist = Infinity
  nodes.forEach((el, i) => {
    const r = el.getBoundingClientRect()
    const mid = (r.left + r.right) / 2
    const dist = Math.abs(mid - cx)
    if (dist < bestDist) {
      bestDist = dist
      best = i
    }
  })
  return best
}

function measureDotPercents(storyRoot: HTMLElement): number[] {
  const scrollEl = getScroller()
  const max = scrollEl.scrollWidth - scrollEl.clientWidth
  if (max <= 0) {
    return STORY_SECTIONS.map(
      (_, i) => (i / Math.max(1, STORY_SECTIONS.length - 1)) * 100,
    )
  }

  return STORY_SECTIONS.map(({ id }, i) => {
    const el = storyRoot.querySelector<HTMLElement>(
      `[data-story-section="${id}"]`,
    )
    if (!el) {
      return (i / Math.max(1, STORY_SECTIONS.length - 1)) * 100
    }
    const targetLeft =
      el.offsetLeft + el.offsetWidth / 2 - scrollEl.clientWidth / 2
    const clamped = Math.max(0, Math.min(max, targetLeft))
    return (clamped / max) * 100
  })
}

function scrollToSectionIndex(
  storyRoot: HTMLElement | null,
  index: number,
): void {
  if (!storyRoot) return
  const scrollEl = getScroller()
  const id = STORY_SECTIONS[index]?.id
  if (!id) return
  const el = storyRoot.querySelector<HTMLElement>(
    `[data-story-section="${id}"]`,
  )
  if (!el) return

  const max = scrollEl.scrollWidth - scrollEl.clientWidth
  const targetLeft =
    el.offsetLeft + el.offsetWidth / 2 - scrollEl.clientWidth / 2
  const x = Math.max(0, Math.min(max, targetLeft))

  gsap.to(scrollEl, {
    scrollTo: { x },
    duration: 0.9,
    ease: 'power2.inOut',
  })
}

export function StoryTimeline() {
  const { storyRoot } = useStoryRoot()
  const progress = useStoryNavStore((s) => s.scrollProgress)
  const activeIndex = useStoryNavStore((s) => s.activeSectionIndex)

  const [dotPercents, setDotPercents] = useState<number[]>(() =>
    STORY_SECTIONS.map(
      (_, i) => (i / Math.max(1, STORY_SECTIONS.length - 1)) * 100,
    ),
  )

  useLayoutEffect(() => {
    if (!storyRoot) return

    assertStorySectionsMatchDom(storyRoot)

    const scrollEl = getScroller()

    const updateDots = () => setDotPercents(measureDotPercents(storyRoot))

    const syncActive = () => {
      useStoryNavStore
        .getState()
        .setActiveSectionIndex(computeActiveSectionIndex(storyRoot))
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: storyRoot,
        scroller: scrollEl,
        horizontal: true,
        start: 'left right',
        end: 'right left',
        onUpdate: () => syncActive(),
        onRefresh: () => {
          syncActive()
          updateDots()
        },
      })
    }, storyRoot)

    const onScroll = () => syncActive()
    scrollEl.addEventListener('scroll', onScroll, { passive: true })

    syncActive()
    updateDots()

    const onResize = () => {
      updateDots()
      syncActive()
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('load', updateDots, { once: true })

    return () => {
      scrollEl.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [storyRoot])

  return (
    <nav
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      aria-label="Story progress"
    >
      <div className="pointer-events-auto mx-auto max-w-5xl px-4">
        <div className="relative mb-1 h-10">
          {STORY_SECTIONS.map((s, i) => {
            const left = dotPercents[i] ?? 0
            const active = i === activeIndex
            const showLabel = active
            return (
              <div
                key={s.id}
                className="group absolute bottom-0 -translate-x-1/2"
                style={{ left: `${left}%` }}
              >
                <span
                  className={`pointer-events-none absolute bottom-full left-1/2 mb-2 max-w-[10rem] -translate-x-1/2 font-mono text-[10px] leading-tight tracking-[0.12em] whitespace-normal text-center uppercase transition-opacity duration-200 md:max-w-none md:whitespace-nowrap ${
                    showLabel
                      ? 'text-amber-200 opacity-100'
                      : 'text-zinc-500 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                  }`}
                >
                  {s.label}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSectionIndex(storyRoot, i)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full outline-none transition-[box-shadow,transform,background-color] focus-visible:ring-2 focus-visible:ring-amber-500/80 ${
                    active
                      ? 'scale-110 bg-amber-500/25 shadow-[0_0_0_2px_rgba(245,158,11,0.85)]'
                      : 'bg-zinc-900/90 hover:scale-105 hover:bg-zinc-800'
                  }`}
                  aria-current={active ? 'step' : undefined}
                  aria-label={`Go to section: ${s.label}`}
                >
                  <span
                    className={`block rounded-full transition-colors ${
                      active
                        ? 'h-2.5 w-2.5 bg-amber-400'
                        : 'h-2 w-2 bg-zinc-500 group-hover:bg-zinc-400'
                    }`}
                  />
                </button>
              </div>
            )
          })}
        </div>

        <div className="relative h-2">
          <div
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-zinc-700/90"
            aria-hidden
          />
          <div
            className="absolute left-0 top-1/2 h-[2px] max-w-full -translate-y-1/2 rounded-full bg-gradient-to-r from-amber-700 via-amber-500 to-amber-400 transition-[width] duration-100"
            style={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }}
            aria-hidden
          />
        </div>
      </div>
    </nav>
  )
}
