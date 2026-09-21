import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Plus } from 'lucide-react'
import { PropertyActions } from '@/components/admin/PropertyActions'

export default async function AdminPropertiesPage() {
  const properties = await prisma.property.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">房产管理</h1>
        <Link
          href="/admin/properties/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          新增房产
        </Link>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700 bg-gray-800/50">
                <th className="text-left py-3 px-4">房产名称</th>
                <th className="text-left py-3 px-4">位置</th>
                <th className="text-right py-3 px-4">总值</th>
                <th className="text-right py-3 px-4">APY</th>
                <th className="text-right py-3 px-4">销售进度</th>
                <th className="text-center py-3 px-4">状态</th>
                <th className="text-center py-3 px-4">操作</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p) => (
                <tr key={p.id} className="border-b border-gray-700/50 hover:bg-gray-750">
                  <td className="py-3 px-4">
                    <div className="font-medium text-white">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.propertyType}</div>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{p.location}</td>
                  <td className="py-3 px-4 text-right text-gray-300">
                    ${p.totalValue.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right text-green-400">{p.apy}%</td>
                  <td className="py-3 px-4 text-right text-gray-300">
                    {((p.soldTokens / p.totalTokens) * 100).toFixed(0)}%
                    <span className="text-xs text-gray-500 ml-1">
                      ({p.soldTokens}/{p.totalTokens})
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex px-2 py-0.5 text-xs rounded-full ${
                        p.isActive
                          ? 'bg-green-900/30 text-green-400'
                          : 'bg-red-900/30 text-red-400'
                      }`}
                    >
                      {p.isActive ? '在售' : '下架'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <PropertyActions id={p.id} isActive={p.isActive} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {properties.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            暂无房产数据，点击"新增房产"添加
          </div>
        )}
      </div>
    </div>
  )
}
