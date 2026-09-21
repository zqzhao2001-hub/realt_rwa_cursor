import fs from 'fs'
import path from 'path'

const JSON_PATH = path.join(process.cwd(), 'prisma', 'vectors.json')

interface VectorEntry {
  id: string
  source_type: string
  source_id: string
  content: string
  vector: number[]
}

let _cache: VectorEntry[] | null = null

function loadData(): VectorEntry[] {
  if (!_cache) {
    try {
      const raw = fs.readFileSync(JSON_PATH, 'utf-8')
      _cache = JSON.parse(raw)
    } catch {
      _cache = []
    }
  }
  return _cache!
}

export function storeEmbedding(
  id: string,
  sourceType: string,
  sourceId: string,
  content: string,
  vector: number[]
) {
  const data = loadData()
  const existing = data.findIndex(d => d.id === id)
  const entry: VectorEntry = { id, source_type: sourceType, source_id: sourceId, content, vector }

  if (existing >= 0) {
    data[existing] = entry
  } else {
    data.push(entry)
  }

  _cache = data
  fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 0), 'utf-8')
}

export function searchSimilar(
  queryVector: number[],
  topK: number = 5,
  sourceType?: string
): Array<{ id: string; sourceId: string; content: string; score: number }> {
  const data = loadData()
  let entries = sourceType ? data.filter(d => d.source_type === sourceType) : data

  const results = entries.map(entry => {
    const score = cosineSimilarity(queryVector, entry.vector)
    return { id: entry.id, sourceId: entry.source_id, content: entry.content, score }
  })

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, topK)
}

export function searchByKeywords(
  query: string,
  topK: number = 10
): Array<{ id: string; sourceId: string; content: string; score: number }> {
  const data = loadData()

  const synonyms: Record<string, string[]> = {
    'rwa': ['代币化', '真实世界资产', 'real world asset', 'tokenization', '房产代币'],
    '代币化': ['tokenization', 'rwa', '代币', 'token'],
    'realtoken': ['realtoken', 'real token', '代币化房产'],
    '房产': ['房地产', '房屋', '物业', 'property', 'real estate'],
    '投资': ['invest', '收益', '回报', 'return', 'apy'],
    '收益': ['apy', '年化', '回报率', '租金收入', 'yield'],
  }

  const rawKeywords = query
    .replace(/[？?！!。，,、：:""''「」【】（）()]/g, ' ')
    .replace(/([a-zA-Z0-9]+)/g, ' $1 ')
    .replace(/([\u4e00-\u9fa5]{1,4})/g, ' $1 ')
    .split(/\s+/)
    .filter(w => w.length > 0)

  const expandedKeywords = new Set<string>()
  for (const kw of rawKeywords) {
    expandedKeywords.add(kw.toLowerCase())
    const syns = synonyms[kw.toLowerCase()]
    if (syns) {
      syns.forEach(s => expandedKeywords.add(s.toLowerCase()))
    }
  }

  const keywords = [...expandedKeywords]

  const results = data.map(entry => {
    const contentLower = entry.content.toLowerCase()
    let score = 0
    for (const kw of keywords) {
      if (contentLower.includes(kw)) {
        score += 1
      }
    }
    return { id: entry.id, sourceId: entry.source_id, content: entry.content, score }
  }).filter(r => r.score > 0)

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, topK)
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return 0
  let dot = 0, normA = 0, normB = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}

export function deleteBySource(sourceType: string, sourceId: string) {
  const data = loadData()
  _cache = data.filter(d => !(d.source_type === sourceType && d.source_id === sourceId))
  fs.writeFileSync(JSON_PATH, JSON.stringify(_cache, null, 0), 'utf-8')
}
