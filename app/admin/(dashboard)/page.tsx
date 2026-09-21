import { prisma } from '@/lib/prisma'
import { Building2, DollarSign, TrendingUp, Users } from 'lucide-react'

export default async function AdminDashboard() {
  const totalProperties = await prisma.property.count()
  const activeProperties = await prisma.property.count({ where: { isActive: true } })
  const properties = await prisma.property.findMany()

  const totalValue = properties.reduce((sum, p) => sum + p.totalValue, 0)
  const totalTokensSold = properties.reduce((sum, p) => sum + p.soldTokens, 0)
  const totalTokens = properties.reduce((sum, p) => sum + p.totalTokens, 0)
  const avgApy = properties.length > 0
    ? properties.reduce((sum, p) => sum + p.apy, 0) / properties.length
    : 0

  const stats = [
    {
      label: '房产总数',
      value: totalProperties,
      sub: `${activeProperties} 个在售`,
      icon: Building2,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
    },
    {
      label: '资产总值',
      value: `$${(totalValue / 1000000).toFixed(2)}M`,
      sub: '所有房产估值总和',
      icon: DollarSign,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
    },
    {
      label: '平均年化收益',
      value: `${avgApy.toFixed(1)}%`,
      sub: '全平台平均 APY',
      icon: TrendingUp,
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
    },
    {
      label: '代币销售率',
      value: `${totalTokens > 0 ? ((totalTokensSold / totalTokens) * 100).toFixed(1) : 0}%`,
      sub: `${totalTokensSold.toLocaleString()} / ${totalTokens.toLocaleString()}`,
      icon: Users,
      color: 'text-purple-400',
      bg: 'bg-purple-400/10',
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">仪表盘</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-gray-800 rounded-xl p-5 border border-gray-700"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-400">{stat.label}</span>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <h2 className="text-lg font-semibold text-white mb-4">最近房产</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="text-left py-3 px-2">名称</th>
                <th className="text-left py-3 px-2">位置</th>
                <th className="text-right py-3 px-2">总值</th>
                <th className="text-right py-3 px-2">APY</th>
                <th className="text-right py-3 px-2">销售进度</th>
              </tr>
            </thead>
            <tbody>
              {properties.slice(0, 5).map((p) => (
                <tr key={p.id} className="border-b border-gray-700/50 text-gray-300">
                  <td className="py-3 px-2 font-medium text-white">{p.name}</td>
                  <td className="py-3 px-2">{p.location}</td>
                  <td className="py-3 px-2 text-right">
                    ${p.totalValue.toLocaleString()}
                  </td>
                  <td className="py-3 px-2 text-right text-green-400">
                    {p.apy}%
                  </td>
                  <td className="py-3 px-2 text-right">
                    {((p.soldTokens / p.totalTokens) * 100).toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
