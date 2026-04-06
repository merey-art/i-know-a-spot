import type { CityMemory, CityMemoryRow } from '../types/memory'

const base =
  typeof import.meta.env.VITE_API_BASE === 'string' &&
  import.meta.env.VITE_API_BASE.length > 0
    ? import.meta.env.VITE_API_BASE.replace(/\/$/, '')
    : ''

function apiUrl(path: string): string {
  return `${base}${path}`
}

type MemoriesResponse = { memories: CityMemoryRow[] }

export function toCityMemory(row: CityMemoryRow): CityMemory {
  return { id: row.id, text: row.text, created_at: row.created_at }
}

export async function fetchMemories(): Promise<CityMemory[]> {
  const res = await fetch(apiUrl('/api/memories'))
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = (await res.json()) as MemoriesResponse
  return data.memories.map(toCityMemory)
}

export async function postMemory(text: string): Promise<CityMemory> {
  const res = await fetch(apiUrl('/api/memories'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  const data = (await res.json()) as { memory?: CityMemoryRow; error?: string }
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
  if (!data.memory) throw new Error('Invalid response')
  return toCityMemory(data.memory)
}
