'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Pencil, Trash2, Power } from 'lucide-react'

export function PropertyActions({ id, isActive }: { id: string; isActive: boolean }) {
  const router = useRouter()

  async function handleToggle() {
    await fetch(`/api/admin/properties/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !isActive }),
    })
    router.refresh()
  }

  async function handleDelete() {
    if (!confirm('确定要删除这个房产吗？此操作不可撤销。')) return
    await fetch(`/api/admin/properties/${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <div className="flex items-center justify-center gap-1">
      <Link
        href={`/admin/properties/${id}/edit`}
        className="p-1.5 text-gray-400 hover:text-blue-400 rounded transition-colors"
        title="编辑"
      >
        <Pencil className="w-4 h-4" />
      </Link>
      <button
        onClick={handleToggle}
        className={`p-1.5 rounded transition-colors ${
          isActive
            ? 'text-gray-400 hover:text-yellow-400'
            : 'text-gray-400 hover:text-green-400'
        }`}
        title={isActive ? '下架' : '上架'}
      >
        <Power className="w-4 h-4" />
      </button>
      <button
        onClick={handleDelete}
        className="p-1.5 text-gray-400 hover:text-red-400 rounded transition-colors"
        title="删除"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
