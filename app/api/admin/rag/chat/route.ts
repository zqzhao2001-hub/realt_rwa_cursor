import { NextResponse } from 'next/server'
import { ragPipeline } from '@/lib/rag'
import { cookies } from 'next/headers'
import { jwtVerify } from 'jose'

async function verifyAdmin() {
  const cookieStore = await cookies()
  const token = cookieStore.get('admin_token')?.value
  if (!token) return false

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET)
    await jwtVerify(token, secret)
    return true
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  const isAdmin = await verifyAdmin()
  if (!isAdmin) {
    return NextResponse.json({ error: '未授权访问' }, { status: 401 })
  }

  try {
    const { message } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: '请提供有效的问题' }, { status: 400 })
    }

    const result = await ragPipeline(message, { isAdmin: true })

    return NextResponse.json({
      answer: result.answer,
      sources: result.sources,
      complexity: result.complexity,
      verified: result.verified,
    })
  } catch (error) {
    console.error('[Admin RAG Error]', error)
    return NextResponse.json(
      { error: 'AI 服务暂时不可用' },
      { status: 500 }
    )
  }
}
