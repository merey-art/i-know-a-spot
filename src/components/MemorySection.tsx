import { useEffect, useState } from 'react'
import { useMemoriesStore } from '../store/useMemoriesStore'
import { refreshScrollTriggers, ScrollReveal } from './ScrollReveal'

const FLOAT_SLOTS: { top: string; left?: string; right?: string }[] = [
  { top: '4%', right: '4%' },
  { top: '18%', left: '56%' },
  { top: '10%', right: '18%' },
  { top: '36%', left: '50%' },
  { top: '48%', right: '8%' },
  { top: '58%', left: '62%' },
  { top: '72%', right: '14%' },
  { top: '26%', right: '3%' },
]

export function MemorySection() {
  const [draft, setDraft] = useState('')
  const [saving, setSaving] = useState(false)

  const memories = useMemoriesStore((s) => s.cityMemories)
  const memoriesLoading = useMemoriesStore((s) => s.memoriesLoading)
  const memoriesError = useMemoriesStore((s) => s.memoriesError)
  const fetchMemories = useMemoriesStore((s) => s.fetchMemories)
  const addCityMemory = useMemoriesStore((s) => s.addCityMemory)

  useEffect(() => {
    void fetchMemories()
  }, [fetchMemories])

  useEffect(() => {
    requestAnimationFrame(() => refreshScrollTriggers())
  }, [memories.length])

  const handleSave = async () => {
    if (!draft.trim() || saving) return
    setSaving(true)
    try {
      await addCityMemory(draft)
      setDraft('')
    } catch {
      /* ошибка уже в memoriesError */
    } finally {
      setSaving(false)
    }
  }

  const fadeToSilence = (
    <ScrollReveal>
      <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-600 uppercase">
        [ fade to silence ]
      </span>
    </ScrollReveal>
  )

  return (
    <div className="relative isolate min-h-[min(88vh,860px)] w-full overflow-visible py-4 md:min-h-[min(85vh,800px)]">
      {memories.map((m, i) => {
        const slot = FLOAT_SLOTS[i % FLOAT_SLOTS.length]!
        const layer = Math.floor(i / FLOAT_SLOTS.length)
        const driftClass =
          i % 2 === 0 ? 'memory-float' : 'memory-float-alt'
        return (
          <div
            key={m.id}
            className="pointer-events-none absolute z-10 max-md:max-w-[42vw] md:max-w-[240px]"
            style={{
              top: slot.top,
              ...(slot.left != null ? { left: slot.left } : {}),
              ...(slot.right != null ? { right: slot.right } : {}),
            }}
          >
            <div
              style={{
                transform: `translate(${layer * 10}px, ${layer * -6}px)`,
              }}
            >
              <div
                className={`${driftClass} pointer-events-auto rounded-md border border-zinc-600/50 bg-zinc-900/65 px-3.5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-sm`}
                style={{ animationDelay: `${(i % 6) * 0.75}s` }}
                title={m.text}
              >
                <ScrollReveal y={32} duration={0.75}>
                  <p className="line-clamp-4 font-serif text-[15px] leading-snug text-zinc-200/95 md:text-base">
                    {m.text}
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </div>
        )
      })}

      <div className="relative z-20 flex min-h-[50vh] flex-col justify-center gap-10 pr-0 md:max-w-xl md:pr-8">
        <div>
          <ScrollReveal>
            <h2 className="font-serif text-3xl text-zinc-200 md:text-4xl">
              How did you see this city?
            </h2>
          </ScrollReveal>
          <div className="mt-6 flex flex-col gap-4">
            <label className="block text-sm text-zinc-500">
              <span className="sr-only">Leave a memory</span>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                placeholder="Leave a memory..."
                className="w-full resize-none border-b border-zinc-700 bg-zinc-950/75 py-2 font-serif text-lg text-zinc-300 backdrop-blur-sm placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                disabled={memoriesLoading || saving}
              />
            </label>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={!draft.trim() || saving || memoriesLoading}
              className="self-start border border-zinc-600 bg-zinc-900/60 px-5 py-2.5 font-mono text-xs tracking-[0.15em] text-zinc-200 uppercase transition-colors hover:border-zinc-500 hover:bg-zinc-800/80 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? 'Saving…' : 'Save memory'}
            </button>
            {memoriesLoading && (
              <p className="font-mono text-xs text-zinc-500">
                Loading shared memories…
              </p>
            )}
            {memoriesError != null && memoriesError !== '' && (
              <p className="max-w-md font-mono text-xs text-red-400/90">
                {memoriesError}
                {' · '}
                <button
                  type="button"
                  className="underline hover:text-red-300"
                  onClick={() => void fetchMemories()}
                >
                  Retry
                </button>
              </p>
            )}
          </div>
          {memories.length > 0 && (
            <ScrollReveal className="mt-6 block max-md:hidden">
              <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-600 uppercase">
                Shared memories drift around this page — hover a note to read it
                in full
              </p>
            </ScrollReveal>
          )}
          {memories.length > 0 && (
            <ScrollReveal className="mt-4 block md:hidden">
              <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-600 uppercase">
                Shared notes float along the edges — scroll sideways to see them
              </p>
            </ScrollReveal>
          )}
        </div>
        <div>{fadeToSilence}</div>
      </div>
    </div>
  )
}
