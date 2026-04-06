import type { ReactNode } from 'react'
import { HeroSlide } from './components/HeroSlide'
import { MentalMapGraphics } from './components/MentalMapGraphics'
import { MemorySection } from './components/MemorySection'
import { ScrollReveal } from './components/ScrollReveal'
import type { StorySectionId } from './story/sections'

function Slide({
  sectionId,
  children,
  className = '',
}: {
  sectionId: StorySectionId
  children: ReactNode
  className?: string
}) {
  return (
    <article
      data-story-section={sectionId}
      className={`flex h-full w-screen shrink-0 flex-col justify-center bg-zinc-950 ${className}`}
    >
      <div className="mx-auto box-border w-full max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-16">
        {children}
      </div>
    </article>
  )
}

function Chapter({
  n,
  title,
}: {
  n: string
  title: string
}) {
  return (
    <ScrollReveal>
      <p className="mb-6 font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
        {n} — {title}
      </p>
    </ScrollReveal>
  )
}

export function StoryContent() {
  return (
    <>
      <HeroSlide sectionId="intro">
        <div className="flex min-h-[70vh] flex-col justify-end gap-8 md:min-h-[60vh]">
          <div>
            <ScrollReveal>
              <h1 className="font-serif text-[clamp(2.75rem,8vw,5.5rem)] font-medium leading-[0.95] tracking-tight text-zinc-100 drop-shadow-sm">
                I Know a Spot
              </h1>
            </ScrollReveal>
            <ScrollReveal className="mt-6 block">
              <p className="max-w-xl font-serif text-xl leading-snug text-zinc-200 md:text-2xl">
                Ereymentau — a place where time feels paused
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal>
            <p className="font-mono text-[12px] tracking-[0.18em] text-zinc-400">
              [ scroll to continue ]
            </p>
          </ScrollReveal>
        </div>
      </HeroSlide>

      <Slide sectionId="mental-map">
        <Chapter n="01" title="Mental Map" />
        <MentalMapGraphics />
      </Slide>

      <Slide sectionId="layers">
        <Chapter n="02" title="Layers of Time" />
        <ScrollReveal>
          <h2 className="mb-6 font-serif text-3xl text-zinc-200 md:text-4xl">
            Things left behind
          </h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className="max-w-2xl text-lg leading-[1.65] text-zinc-400 md:text-xl">
            The wind carries dust from the old mining roads. What was once the
            center of everything is now a quiet monument to a different era.
            Layers of time accumulate, visible only to those who pause long
            enough to look.
          </p>
        </ScrollReveal>
      </Slide>

      <Slide sectionId="space">
        <Chapter n="03" title="Space & Breath" />
        <ScrollReveal>
          <h2 className="mb-6 font-serif text-4xl text-zinc-100 md:text-5xl">
            Kobeytuz
          </h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className="max-w-xl text-lg leading-[1.65] text-zinc-400 md:text-xl">
            A sudden breath of color in the monochrome expanse. The salt
            remembers the water that left it behind.
          </p>
        </ScrollReveal>
      </Slide>

      <Slide sectionId="faces">
        <Chapter n="04" title="Faces as Landscapes" />
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <figure className="flex flex-col gap-4 border-l border-zinc-700 pl-6">
            <ScrollReveal>
              <blockquote className="font-serif text-2xl leading-snug text-zinc-200 md:text-3xl">
                &ldquo;Why did you stay?&rdquo;
              </blockquote>
            </ScrollReveal>
            <ScrollReveal>
              <figcaption className="font-mono text-xs tracking-wider text-zinc-500">
                Silence — 0:14
              </figcaption>
            </ScrollReveal>
          </figure>
          <figure className="flex flex-col gap-4 border-l border-zinc-700 pl-6">
            <ScrollReveal>
              <blockquote className="font-serif text-2xl leading-snug text-zinc-200 md:text-3xl">
                &ldquo;I don&apos;t remember leaving.&rdquo;
              </blockquote>
            </ScrollReveal>
            <ScrollReveal>
              <figcaption className="font-mono text-xs tracking-wider text-zinc-500">
                Wind — 0:08
              </figcaption>
            </ScrollReveal>
          </figure>
        </div>
      </Slide>

      <Slide sectionId="realities">
        <Chapter n="05" title="Multiple Realities" />
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <section>
            <ScrollReveal>
              <h3 className="mb-3 font-serif text-xl text-zinc-200">
                Perspective I — Stillness
              </h3>
            </ScrollReveal>
            <ScrollReveal>
              <p className="text-base leading-relaxed text-zinc-500">
                Observing without interfering. The static frame lets the dust
                settle.
              </p>
            </ScrollReveal>
          </section>
          <section>
            <ScrollReveal>
              <h3 className="mb-3 font-serif text-xl text-zinc-200">
                Perspective III — Fragments
              </h3>
            </ScrollReveal>
            <ScrollReveal>
              <p className="text-base leading-relaxed text-zinc-500">
                Focusing on the scars. Textures that prove time was here.
              </p>
            </ScrollReveal>
          </section>
          <section>
            <ScrollReveal>
              <h3 className="mb-3 font-serif text-xl text-zinc-200">
                Perspective II — Motion
              </h3>
            </ScrollReveal>
            <ScrollReveal>
              <p className="text-base leading-relaxed text-zinc-500">
                Walking through memory. The camera breathes, hesitates, and moves
                on.
              </p>
            </ScrollReveal>
          </section>
        </div>
      </Slide>

      <Slide sectionId="outro">
        <MemorySection />
      </Slide>
    </>
  )
}
