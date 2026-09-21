import 'dotenv/config'
import fs from 'fs'
import path from 'path'

const EMBEDDING_URL = process.env.EMBEDDING_SERVICE_URL || 'http://localhost:5100'
const CHUNK_SIZE = 500
const CHUNK_OVERLAP = 50

function splitIntoChunks(text: string): string[] {
  const cleaned = text.replace(/\n{3,}/g, '\n\n').trim()
  if (cleaned.length <= CHUNK_SIZE) return [cleaned]

  const chunks: string[] = []
  let start = 0

  while (start < cleaned.length) {
    let end = start + CHUNK_SIZE
    if (end < cleaned.length) {
      const bp = Math.max(
        cleaned.lastIndexOf('\n', end),
        cleaned.lastIndexOf('。', end),
        cleaned.lastIndexOf('. ', end)
      )
      if (bp > start + CHUNK_SIZE * 0.5) end = bp + 1
    } else {
      end = cleaned.length
    }
    const chunk = cleaned.slice(start, end).trim()
    if (chunk.length > 20) chunks.push(chunk)
    start = end - CHUNK_OVERLAP
    if (start >= cleaned.length) break
  }
  return chunks
}

async function getEmbedding(text: string): Promise<number[]> {
  const res = await fetch(`${EMBEDDING_URL}/embed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  const data = await res.json()
  return data.embedding
}

async function main() {
  const Database = (await import('better-sqlite3')).default
  const dbPath = path.join(process.cwd(), 'prisma', 'vectors.db')
  const db = new Database(dbPath)
  db.pragma('journal_mode = WAL')
  db.exec(`
    CREATE TABLE IF NOT EXISTS embeddings (
      id TEXT PRIMARY KEY,
      source_type TEXT NOT NULL,
      source_id TEXT NOT NULL,
      content TEXT NOT NULL,
      vector BLOB NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_source ON embeddings(source_type, source_id);
  `)

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO embeddings (id, source_type, source_id, content, vector)
    VALUES (?, ?, ?, ?, ?)
  `)

  const kbDir = path.join(process.cwd(), 'knowledge-base')
  const files = fs.readdirSync(kbDir).filter(f => f.endsWith('.md') || f.endsWith('.txt'))

  console.log(`[RAG] Found ${files.length} knowledge base files`)
  let totalChunks = 0

  for (const file of files) {
    const content = fs.readFileSync(path.join(kbDir, file), 'utf-8')
    const chunks = splitIntoChunks(content)
    console.log(`[RAG] ${file}: ${chunks.length} chunks`)

    for (let i = 0; i < chunks.length; i++) {
      const vector = await getEmbedding(chunks[i])
      const buf = Buffer.from(new Float32Array(vector).buffer)
      stmt.run(`kb_${file}_${i}`, 'knowledge', file, chunks[i], buf)
      totalChunks++
    }
  }

  db.close()
  console.log(`[RAG] Done! Indexed ${totalChunks} chunks from ${files.length} files.`)
}

main().catch(err => {
  console.error('[RAG] Failed:', err)
  process.exit(1)
})
