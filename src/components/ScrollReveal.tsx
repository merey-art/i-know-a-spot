import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef, type ReactNode } from 'react'

gsap.registerPlugin(ScrollTrigger)

/** Пауза перед скрытием (toggleActions не умеют delay — делаем через delayedCall). */
const REVERSE_DELAY_SEC = 0.45

function getScroller(): HTMLElement {
  return (document.scrollingElement ?? document.documentElement) as HTMLElement
}

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  y?: number
  duration?: number
}

export function ScrollReveal({
  children,
  className = '',
  y = 48,
  duration = 0.9,
}: ScrollRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return

    let pendingReverse: gsap.core.Tween | null = null

    const cancelPendingReverse = () => {
      pendingReverse?.kill()
      pendingReverse = null
    }

    const scheduleReverse = (tween: gsap.core.Animation) => {
      cancelPendingReverse()
      pendingReverse = gsap.delayedCall(REVERSE_DELAY_SEC, () => {
        tween.reverse()
        cancelPendingReverse()
      })
    }

    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        el,
        { y, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            scroller: getScroller(),
            horizontal: true,
            /* Входит справа, пока левый край не встретил правый край вьюпорта */
            start: 'left right',
            /* Держим видимым до полного ухода влево: правый край триггера прошёл левый край скролла
               (аналог «проскроллил за край», как bottom/top у вертикального скролла) */
            end: 'right left',
            /* play / play на вход — reverse только по таймеру в onLeave / onLeaveBack */
            toggleActions: 'play none play none',
            invalidateOnRefresh: true,
            onEnter: cancelPendingReverse,
            onEnterBack: cancelPendingReverse,
            onLeave: () => scheduleReverse(tween),
            onLeaveBack: () => scheduleReverse(tween),
          },
        },
      )
    }, el)

    return () => {
      cancelPendingReverse()
      ctx.revert()
    }
  }, [y, duration])

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  )
}

export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh()
}
