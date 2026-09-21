'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2, Database, RefreshCw } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  sources?: Array<{ id: string; content: string; score: number }>
  complexity?: string
  verified?: boolean
}

export default function AdminAIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: '管理员你好！我可以帮你查询房产数据、用户统计、收益分析等。请问有什么需要？' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [indexing, setIndexing] = useState(false)
  const [showSources, setShowSources] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend() {
    if (!input.trim() || loading) return

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/admin/rag/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.content }),
      })

      const data = await res.json()

      if (res.ok) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.answer,
          sources: data.sources,
          complexity: data.complexity,
          verified: data.verified,
        }])
      } else {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.error || '出错了，请重试。',
        }])
      }
    } catch {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '网络错误，请检查连接。',
      }])
    } finally {
      setLoading(false)
    }
  }

  async function handleReindex() {
    setIndexing(true)
    try {
      const res = await fetch('/api/admin/rag/index', { method: 'POST' })
      const data = await res.json()
      alert(data.message || data.error)
    } catch {
      alert('索引失败')
    } finally {
      setIndexing(false)
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bot className="h-8 w-8 text-vibrant-orange" />
          <div>
            <h1 className="text-2xl font-bold text-white">AI 助手</h1>
            <p className="text-sm text-gray-400">基于 RAG 的智能问答，支持房产数据查询与分析</p>
          </div>
        </div>
        <button
          onClick={handleReindex}
          disabled={indexing}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-4 py-2 text-sm text-gray-300 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${indexing ? 'animate-spin' : ''}`} />
          {indexing ? '索引中...' : '重建索引'}
        </button>
      </div>

      <div className="bg-dark-card border border-white/10 rounded-2xl h-[600px] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-vibrant-orange/20 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-vibrant-orange" />
                </div>
              )}
              <div className={`max-w-[70%] ${msg.role === 'user' ? '' : ''}`}>
                <div className={`rounded-xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-vibrant-orange text-white'
                    : 'bg-white/5 text-gray-200'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
                {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2">
                    <button
                      onClick={() => setShowSources(showSources === msg.id ? null : msg.id)}
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300"
                    >
                      <Database className="h-3 w-3" />
                      {msg.sources.length} 个数据源
                      {msg.complexity === 'complex' && <span className="ml-2 text-yellow-500">深度分析</span>}
                      {msg.verified === false && <span className="ml-2 text-yellow-400">已修正</span>}
                    </button>
                    {showSources === msg.id && (
                      <div className="mt-2 space-y-2">
                        {msg.sources.map((s, i) => (
                          <div key={i} className="bg-white/5 rounded-lg p-2 text-xs text-gray-400 border border-white/5">
                            <div className="flex justify-between mb-1">
                              <span>相关度: {(s.score * 100).toFixed(1)}%</span>
                            </div>
                            <p className="line-clamp-3">{s.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-blue-400" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-vibrant-orange/20 flex items-center justify-center">
                <Bot className="h-5 w-5 text-vibrant-orange" />
              </div>
              <div className="bg-white/5 rounded-xl px-4 py-3">
                <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/10">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="输入问题，如：当前收益最高的房产是哪个？"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-vibrant-orange/50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="bg-vibrant-orange hover:bg-vibrant-orange/90 disabled:opacity-50 text-white rounded-lg px-5 py-3 transition-colors"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
