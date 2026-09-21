'use client'

import { useState, useEffect, useRef } from 'react'
import { Upload, FileText, Trash2, Loader2, Database, FolderOpen } from 'lucide-react'

interface Document {
  id: string
  filename: string
  type: string
  category: string
  size: number
  chunks: number
  status: string
  createdAt: string
}

const CATEGORIES = [
  { value: 'property_docs', label: '房产文档' },
  { value: 'rwa_knowledge', label: 'RWA 知识库' },
  { value: 'platform_docs', label: '平台帮助' },
  { value: 'general', label: '通用' },
]

export default function KnowledgeBasePage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [uploading, setUploading] = useState(false)
  const [category, setCategory] = useState('general')
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchDocuments()
  }, [])

  async function fetchDocuments() {
    const res = await fetch('/api/admin/rag/documents')
    if (res.ok) {
      setDocuments(await res.json())
    }
  }

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return
    setUploading(true)

    for (const file of Array.from(files)) {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('category', category)

      try {
        const res = await fetch('/api/admin/rag/documents', {
          method: 'POST',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) {
          alert(`${file.name}: ${data.error}`)
        }
      } catch {
        alert(`${file.name}: 上传失败`)
      }
    }

    setUploading(false)
    fetchDocuments()
  }

  async function handleDelete(id: string, filename: string) {
    if (!confirm(`确定删除 "${filename}" 及其所有向量数据？`)) return

    const res = await fetch('/api/admin/rag/documents', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })

    if (res.ok) {
      fetchDocuments()
    } else {
      alert('删除失败')
    }
  }

  function formatSize(bytes: number) {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Database className="h-8 w-8 text-vibrant-orange" />
        <div>
          <h1 className="text-2xl font-bold text-white">知识库管理</h1>
          <p className="text-sm text-gray-400">
            上传文档作为 RAG 知识源，支持 PDF、TXT、Markdown、Word
          </p>
        </div>
      </div>

      {/* Upload Area */}
      <div className="mb-6 bg-dark-card border border-white/10 rounded-xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <label className="text-sm text-gray-300">分类：</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white"
          >
            {CATEGORIES.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); handleUpload(e.dataTransfer.files) }}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
            dragOver
              ? 'border-vibrant-orange bg-vibrant-orange/5'
              : 'border-white/20 hover:border-white/40'
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-10 w-10 animate-spin text-vibrant-orange" />
              <p className="text-gray-300">正在解析并向量化...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload className="h-10 w-10 text-gray-400" />
              <p className="text-gray-300">拖拽文件到这里，或点击选择</p>
              <p className="text-xs text-gray-500">支持 PDF、TXT、MD、DOCX，最大 20MB</p>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.md,.markdown,.docx"
          onChange={e => handleUpload(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Document List */}
      <div className="bg-dark-card border border-white/10 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FolderOpen className="h-5 w-5" />
            已上传文档 ({documents.length})
          </h2>
        </div>

        {documents.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            暂无文档，上传文件后将自动向量化并加入知识库
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {documents.map(doc => (
              <div key={doc.id} className="px-6 py-4 flex items-center justify-between hover:bg-white/5">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-white font-medium">{doc.filename}</p>
                    <p className="text-xs text-gray-500">
                      {formatSize(doc.size)} · {doc.chunks} 个片段 ·
                      {CATEGORIES.find(c => c.value === doc.category)?.label || doc.category} ·
                      {new Date(doc.createdAt).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    doc.status === 'indexed'
                      ? 'bg-green-500/10 text-green-400'
                      : doc.status === 'indexing'
                      ? 'bg-yellow-500/10 text-yellow-400'
                      : 'bg-red-500/10 text-red-400'
                  }`}>
                    {doc.status === 'indexed' ? '已索引' : doc.status === 'indexing' ? '索引中' : '待处理'}
                  </span>
                  <button
                    onClick={() => handleDelete(doc.id, doc.filename)}
                    className="text-gray-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
