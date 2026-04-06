import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import type { StorySectionId } from '../story/sections'

gsap.registerPlugin(ScrollTrigger)

const HERO_BG = '/hero-i-know-a-spot.jpg'

function getScroller(): HTMLElement {
  return (document.scrollingElement ?? document.documentElement) as HTMLElement
}

export function HeroSlide({
  sectionId,
  children,
}: {
  sectionId: StorySectionId
  children: ReactNode
}) {
  const rootRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const slide = rootRef.current
    const bg = bgRef.current
    if (!slide || !bg) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { autoAlpha: 1, scale: 1, filter: 'blur(0px)' },
        {
          autoAlpha: 0,
          scale: 1.1,
          filter: 'blur(16px)',
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            scroller: getScroller(),
            horizontal: true,
            start: 'left right',
            end: 'right left',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        },
      )
    }, slide)

    return () => ctx.revert()
  }, [])

  return (
    <article
      ref={rootRef}
      data-story-section={sectionId}
      className="relative isolate flex h-full w-screen shrink-0 flex-col justify-center overflow-hidden bg-zinc-950"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -z-20 min-h-full min-w-full will-change-[transform,filter,opacity]"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-zinc-900/25"
        aria-hidden
      />
      <div className="relative z-10 mx-auto box-border w-full max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-16">
        {children}
      </div>
    </article>
  )
}
