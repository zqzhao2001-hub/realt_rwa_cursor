import { NextResponse } from 'next/server'
import { ragPipeline } from '@/lib/rag'

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: '请提供有效的问题' }, { status: 400 })
    }

    if (message.length > 1000) {
      return NextResponse.json({ error: '问题过长，请控制在1000字以内' }, { status: 400 })
    }

    const result = await ragPipeline(message, { isAdmin: false })

    return NextResponse.json({
      answer: result.answer,
      sources: result.sources.map(s => ({ id: s.id, score: s.score })),
      complexity: result.complexity,
      verified: result.verified,
    })
  } catch (error) {
    console.error('[RAG Chat Error]', error)
    return NextResponse.json(
      { error: 'AI 服务暂时不可用，请稍后再试' },
      { status: 500 }
    )
  }
}
