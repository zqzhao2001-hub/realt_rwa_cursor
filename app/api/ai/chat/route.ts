import { NextResponse } from 'next/server'
import { getSkillPrompt } from '@/lib/ai/skills'
import fs from 'fs'
import path from 'path'

const AI_GATEWAY_URL = process.env.AI_GATEWAY_URL
const AI_GATEWAY_KEY = process.env.AI_GATEWAY_KEY

interface CachedProperty {
  name: string
  location: string
  totalValue: number
  tokenPrice: number
  apy: number
  propertyType: string
  monthlyRent: number
  soldTokens: number
  totalTokens: number
}

function getPropertyContext(): string {
  try {
    const filePath = path.join(process.cwd(), 'lib/ai/properties-cache.json')
    const raw = fs.readFileSync(filePath, 'utf-8')
    const properties: CachedProperty[] = JSON.parse(raw)

    if (properties.length === 0) return ''

    const summary = properties.map(p =>
      `${p.name}（${p.location}）| 类型: ${p.propertyType} | 总价: $${p.totalValue.toLocaleString()} | 代币价格: $${p.tokenPrice} | APY: ${p.apy}% | 月租: $${p.monthlyRent} | 已售: ${p.soldTokens}/${p.totalTokens}`
    ).join('\n')

    return `\n\n当前平台在售房产数据：\n${summary}`
  } catch {
    return ''
  }
}

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: '请提供有效的问题' }, { status: 400 })
    }

    if (message.length > 1000) {
      return NextResponse.json({ error: '问题过长，请控制在1000字以内' }, { status: 400 })
    }

    const skillPrompt = getSkillPrompt()
    const propertyData = getPropertyContext()

    const systemMessage = `${skillPrompt}${propertyData}

回答规则：
- 基于以上知识和数据回答用户问题
- 如果涉及具体房产数据，引用上面的在售房产信息
- 保持简洁、准确、有帮助
- 不要编造不存在的数据
- 用中文回答`

    if (!AI_GATEWAY_URL || !AI_GATEWAY_KEY) {
      return NextResponse.json({
        answer: 'AI 服务未配置，请联系管理员设置 API Key。',
        mode: 'skill',
      })
    }

    const models = ['claude-sonnet-4-6', 'MiniMax-M3', 'mimo-v2.5']

    for (const model of models) {
      try {
        const res = await fetch(`${AI_GATEWAY_URL}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AI_GATEWAY_KEY}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: systemMessage },
              { role: 'user', content: message },
            ],
            temperature: 0.7,
            max_tokens: 1024,
          }),
          signal: AbortSignal.timeout(30000),
        })

        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            answer: data.choices?.[0]?.message?.content || '未能生成回答',
            mode: 'skill',
            model,
          })
        }
      } catch { continue }
    }

    return NextResponse.json({ error: 'AI 服务暂时不可用' }, { status: 503 })
  } catch (error) {
    console.error('[AI Chat Error]', error)
    return NextResponse.json({ error: 'AI 服务暂时不可用，请稍后再试' }, { status: 500 })
  }
}
