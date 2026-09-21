import { MODELS, type ModelRole } from './models'

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export async function callLLM(
  role: ModelRole,
  messages: ChatMessage[],
  options?: { temperature?: number; maxTokens?: number }
): Promise<string> {
  const baseURL = process.env.AI_GATEWAY_URL
  const apiKey = process.env.AI_GATEWAY_KEY
  const config = MODELS[role]
  const modelsToTry = [config.id, ...config.backups]

  for (const model of modelsToTry) {
    try {
      const res = await fetch(`${baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: options?.temperature ?? 0.7,
          max_tokens: options?.maxTokens ?? 2048,
        }),
        signal: AbortSignal.timeout(30000),
      })

      if (!res.ok) {
        console.warn(`[RAG] Model ${model} returned ${res.status}`)
        continue
      }

      const data = await res.json()
      return data.choices?.[0]?.message?.content ?? ''
    } catch (err) {
      console.warn(`[RAG] Model ${model} failed:`, err)
      continue
    }
  }

  throw new Error(`[RAG] All models failed for role: ${role}`)
}

export async function getEmbedding(text: string): Promise<number[]> {
  const url = process.env.EMBEDDING_SERVICE_URL || 'http://localhost:5100'

  try {
    const res = await fetch(`${url}/embed`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(3000),
    })

    if (res.ok) {
      const data = await res.json()
      return data.embedding
    }
  } catch {
    // service unavailable
  }

  return []
}

export async function rerank(
  query: string,
  documents: string[],
  topK: number = 5
): Promise<Array<{ document: string; score: number }>> {
  const keywords = extractKeywords(query)

  const scored = documents.map(doc => {
    const docLower = doc.toLowerCase()
    let score = 0
    for (const kw of keywords) {
      if (docLower.includes(kw.toLowerCase())) {
        score += 1
      }
    }
    return { document: doc, score }
  })

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, topK)
}

function extractKeywords(query: string): string[] {
  const stopwords = new Set(['的', '是', '在', '了', '有', '和', '就', '不', '人', '都', '一', '个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这', '他', '么', '那', '被', '她', '比', '我', '什么', '哪', '怎么', 'the', 'is', 'a', 'an', 'of', 'to', 'in', 'for', 'on', 'with', 'how', 'what', 'which', 'where', 'who'])

  return query
    .replace(/[？?！!。，,、]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 1 && !stopwords.has(w))
}
