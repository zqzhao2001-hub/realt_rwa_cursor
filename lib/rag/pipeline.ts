import { callLLM, getEmbedding, rerank, type ChatMessage } from './llm'
import { searchSimilar, searchByKeywords } from './vector-store'

export type QueryComplexity = 'simple' | 'complex'

export interface RAGResult {
  answer: string
  sources: Array<{ id: string; content: string; score: number }>
  complexity: QueryComplexity
  verified: boolean
}

export async function ragPipeline(
  userQuery: string,
  context?: { isAdmin?: boolean }
): Promise<RAGResult> {
  let candidates: Array<{ id: string; sourceId: string; content: string; score: number }>

  const queryVector = await getEmbedding(userQuery)
  if (queryVector.length > 0) {
    candidates = searchSimilar(queryVector, 10)
  } else {
    candidates = searchByKeywords(userQuery)
  }

  if (candidates.length === 0) {
    return {
      answer: '抱歉，我没有找到与您问题相关的信息。请尝试换个方式提问。',
      sources: [],
      complexity: 'simple',
      verified: true,
    }
  }

  const ranked = await rankContent(userQuery, candidates)
  const complexity = await classifyComplexity(userQuery)

  let answer: string
  const verified = true

  try {
    answer = await generateAnswer(userQuery, ranked, complexity, context)
  } catch (err) {
    console.warn('[RAG] LLM unavailable, returning raw sources:', err)
    answer = ranked
      .slice(0, 3)
      .map(r => r.content.slice(0, 300))
      .join('\n\n---\n\n')
    answer = `以下是与您问题相关的信息：\n\n${answer}`
  }

  return {
    answer,
    sources: ranked.slice(0, 5).map(r => ({ id: r.sourceId, content: r.content.slice(0, 200), score: r.score })),
    complexity,
    verified,
  }
}

async function rankContent(
  query: string,
  candidates: Array<{ id: string; sourceId: string; content: string; score: number }>
): Promise<typeof candidates> {
  if (candidates.length <= 3) return candidates

  const documents = candidates.map(c => c.content)
  const reranked = await rerank(query, documents, 5)

  return reranked.map(r => {
    const original = candidates.find(c => c.content === r.document)!
    return { ...original, score: r.score }
  }).filter(Boolean)
}

function classifyComplexity(query: string): QueryComplexity {
  const complexKeywords = ['对比', '分析', '建议', '推荐', '投资', '回报', '风险', 'ROI', '收益率', '组合', '策略', 'compare', 'analyze', 'recommend', 'portfolio']
  const isComplex = complexKeywords.some(k => query.toLowerCase().includes(k.toLowerCase()))
  return isComplex ? 'complex' : 'simple'
}

async function generateAnswer(
  query: string,
  sources: Array<{ content: string }>,
  complexity: QueryComplexity,
  context?: { isAdmin?: boolean }
): Promise<string> {
  const role = complexity === 'complex' ? 'reasoning' : 'daily'
  const trimmedSources = sources.slice(0, 3).map(s => s.content.slice(0, 300))
  const sourceText = trimmedSources.join('\n---\n')

  const systemPrompt = context?.isAdmin
    ? '你是 RealEstateX 平台管理员AI助手。基于数据回答问题，简洁专业。'
    : '你是 RealEstateX 平台AI顾问。基于数据回答问题，准确有帮助。不编造数据。'

  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `数据:\n${sourceText}\n\n问题: ${query}` },
  ]

  return callLLM(role, messages, {
    temperature: complexity === 'complex' ? 0.3 : 0.7,
    maxTokens: 1024,
  })
}
