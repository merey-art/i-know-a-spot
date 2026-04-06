/**
 * Shared memories API (SQLite). Run: npm run server
 * Dev: Vite proxies /api → this server (see vite.config.ts).
 */
import cors from 'cors'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'
import Database from 'better-sqlite3'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')
const dataDir = path.join(rootDir, 'data')
const dbPath = process.env.DB_PATH || path.join(dataDir, 'memories.db')

const MAX_TEXT_LEN = 2000
const PORT = Number(process.env.PORT) || 8787

fs.mkdirSync(dataDir, { recursive: true })

const db = new Database(dbPath)
db.exec(`
  CREATE TABLE IF NOT EXISTS memories (
    id TEXT PRIMARY KEY,
    text TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_memories_created ON memories(created_at);
`)

const app = express()
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
)
app.use(express.json({ limit: '16kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/memories', (_req, res) => {
  try {
    const rows = db
      .prepare(
        'SELECT id, text, created_at FROM memories ORDER BY created_at DESC LIMIT 500',
      )
      .all()
    res.json({ memories: rows })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to load memories' })
  }
})

app.post('/api/memories', (req, res) => {
  const raw = req.body?.text
  if (typeof raw !== 'string') {
    res.status(400).json({ error: 'text must be a string' })
    return
  }
  const text = raw.trim()
  if (!text) {
    res.status(400).json({ error: 'text is empty' })
    return
  }
  if (text.length > MAX_TEXT_LEN) {
    res.status(400).json({ error: `text too long (max ${MAX_TEXT_LEN})` })
    return
  }

  const id = randomUUID()
  const created_at = new Date().toISOString()

  try {
    db.prepare(
      'INSERT INTO memories (id, text, created_at) VALUES (?, ?, ?)',
    ).run(id, text, created_at)
    res.status(201).json({ memory: { id, text, created_at } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to save memory' })
  }
})

app.listen(PORT, () => {
  console.log(`memories API http://localhost:${PORT}`)
})
