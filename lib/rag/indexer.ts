import { prisma } from '@/lib/prisma'
import { getEmbedding } from './llm'
import { storeEmbedding, deleteBySource } from './vector-store'

function propertyToText(p: {
  name: string; location: string; address: string; description: string;
  totalValue: number; tokenPrice: number; apy: number; propertyType: string;
  bedrooms: number; bathrooms: number; sqft: number; monthlyRent: number;
  netRentMonthly: number; yearBuilt: number;
}): string {
  return [
    `房产名称: ${p.name}`,
    `位置: ${p.location}`,
    `地址: ${p.address}`,
    `描述: ${p.description}`,
    `总价值: $${p.totalValue.toLocaleString()}`,
    `代币价格: $${p.tokenPrice}`,
    `年化收益率(APY): ${p.apy}%`,
    `类型: ${p.propertyType}`,
    `卧室: ${p.bedrooms}, 浴室: ${p.bathrooms}`,
    `面积: ${p.sqft} sqft`,
    `建造年份: ${p.yearBuilt}`,
    `月租金: $${p.monthlyRent}`,
    `净月租金: $${p.netRentMonthly}`,
  ].join('\n')
}

export async function indexProperty(propertyId: string) {
  const p = await prisma.property.findUnique({ where: { id: propertyId } })
  if (!p) return

  deleteBySource('property', propertyId)

  const text = propertyToText(p)
  const vector = await getEmbedding(text)
  storeEmbedding(`prop_${propertyId}`, 'property', propertyId, text, vector)
}

export async function indexAllProperties() {
  const properties = await prisma.property.findMany({ where: { isActive: true } })
  let count = 0

  for (const p of properties) {
    const text = propertyToText(p)
    const vector = await getEmbedding(text)
    storeEmbedding(`prop_${p.id}`, 'property', p.id, text, vector)
    count++
    console.log(`[RAG] Indexed ${count}/${properties.length}: ${p.name}`)
  }

  return count
}
