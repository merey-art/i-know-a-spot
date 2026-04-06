import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const CLIP_HIDDEN = 'inset(0px 100% 0px 0px)'
const CLIP_VISIBLE = 'inset(0px 0% 0px 0px)'

function getScroller(): HTMLElement {
  return (document.scrollingElement ?? document.documentElement) as HTMLElement
}

export function MentalMapGraphics() {
  const rootRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLImageElement>(null)
  const markerRef = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const map = mapRef.current
    const marker = markerRef.current
    if (!root || !map || !marker) return

    const slide = root.closest('article')
    const triggerEl = (slide ?? root) as HTMLElement

    const refresh = () => ScrollTrigger.refresh()

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: triggerEl,
            scroller: getScroller(),
            horizontal: true,
            // Horizontal scroll: start before the slide fully enters (like top 80% on vertical sites).
            // end at center so the reveal finishes while the section is on screen, not after it exits.
            start: 'left right-=15%',
            end: 'center center',
            scrub: 0.2,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          map,
          {
            clipPath: CLIP_HIDDEN,
            autoAlpha: 0,
          },
          {
            clipPath: CLIP_VISIBLE,
            autoAlpha: 1,
            duration: 1,
            ease: 'none',
          },
        )
        .fromTo(
          marker,
          {
            clipPath: CLIP_HIDDEN,
            autoAlpha: 0,
          },
          {
            clipPath: CLIP_VISIBLE,
            autoAlpha: 1,
            duration: 0.65,
            ease: 'none',
          },
          0.1,
        )
    }, root)

    const bump = () => refresh()
    map.addEventListener('load', bump, { once: true })
    marker.addEventListener('load', bump, { once: true })
    if (map.complete && map.naturalWidth > 0) bump()
    if (marker.complete && marker.naturalWidth > 0) bump()

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(bump)
    })

    return () => {
      cancelAnimationFrame(raf)
      ctx.revert()
    }
  }, [])

  return (
    <div className="flex w-full justify-center overflow-visible py-4">
      <div
        ref={rootRef}
        className="relative flex min-h-[min(58vh,520px)] w-full max-w-5xl items-center justify-center overflow-visible"
      >
        <img
          ref={mapRef}
          src="/mental-map.png"
          alt=""
          className="block h-auto w-full origin-center scale-[2] object-contain will-change-[clip-path,opacity]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 max-h-[28%] w-full max-w-[28%] -translate-x-1/2 -translate-y-1/2 select-none">
          <img
            ref={markerRef}
            src="/mental-map-center.png"
            alt=""
            className="mx-auto block h-full max-h-full w-auto object-contain will-change-[clip-path,opacity]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  )
}
