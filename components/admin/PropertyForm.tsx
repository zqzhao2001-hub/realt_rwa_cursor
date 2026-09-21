'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ImageUpload, GalleryUpload } from './ImageUpload'

interface PropertyFormData {
  name: string
  location: string
  address: string
  description: string
  totalValue: number
  tokenPrice: number
  apy: number
  totalTokens: number
  soldTokens: number
  propertyType: string
  bedrooms: number
  bathrooms: number
  sqft: number
  lotSize: number
  yearBuilt: number
  monthlyRent: number
  dealDeadline: string
  imageUrl: string
  gallery: string
  tags: string
  highlights: string
  landValue: number
  buildingValue: number
  improvementValue: number
  marketAppreciation: number
  assessedTotal: number
  valuationDate: string
  appraiser: string
  grossRentMonthly: number
  propertyMgmtFee: number
  insuranceMonthly: number
  propertyTaxMonthly: number
  maintenanceMonthly: number
  netRentMonthly: number
  tokenStandard: string
  blockchain: string
  contractAddress: string
  rentStartDate: string
}

const defaultData: PropertyFormData = {
  name: '',
  location: '',
  address: '',
  description: '',
  totalValue: 0,
  tokenPrice: 50,
  apy: 0,
  totalTokens: 0,
  soldTokens: 0,
  propertyType: '',
  bedrooms: 0,
  bathrooms: 0,
  sqft: 0,
  lotSize: 0,
  yearBuilt: 2024,
  monthlyRent: 0,
  dealDeadline: '',
  imageUrl: '',
  gallery: '[]',
  tags: '[]',
  highlights: '[]',
  landValue: 0,
  buildingValue: 0,
  improvementValue: 0,
  marketAppreciation: 0,
  assessedTotal: 0,
  valuationDate: '',
  appraiser: '',
  grossRentMonthly: 0,
  propertyMgmtFee: 0,
  insuranceMonthly: 0,
  propertyTaxMonthly: 0,
  maintenanceMonthly: 0,
  netRentMonthly: 0,
  tokenStandard: 'ERC-20',
  blockchain: 'Ethereum (Gnosis Chain)',
  contractAddress: '',
  rentStartDate: '',
}

export function PropertyForm({
  initialData,
  propertyId,
}: {
  initialData?: Partial<PropertyFormData>
  propertyId?: string
}) {
  const router = useRouter()
  const [form, setForm] = useState<PropertyFormData>({ ...defaultData, ...initialData })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isEdit = !!propertyId

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const url = isEdit
      ? `/api/admin/properties/${propertyId}`
      : '/api/admin/properties'
    const method = isEdit ? 'PATCH' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || '保存失败')
        return
      }

      router.push('/admin/properties')
      router.refresh()
    } catch {
      setError('网络错误，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-3 text-sm text-red-400 bg-red-900/30 rounded-lg">{error}</div>
      )}

      <Section title="基本信息">
        <Field label="房产名称" name="name" value={form.name} onChange={handleChange} required />
        <Field label="位置" name="location" value={form.location} onChange={handleChange} placeholder="City, State" required />
        <Field label="详细地址" name="address" value={form.address} onChange={handleChange} required className="col-span-2" />
        <Field label="房产类型" name="propertyType" value={form.propertyType} onChange={handleChange} required />
        <Field label="建造年份" name="yearBuilt" type="number" value={form.yearBuilt} onChange={handleChange} />
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1.5">描述</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </Section>

      <Section title="房产参数">
        <Field label="卧室数" name="bedrooms" type="number" value={form.bedrooms} onChange={handleChange} />
        <Field label="卫浴数" name="bathrooms" type="number" value={form.bathrooms} onChange={handleChange} />
        <Field label="面积 (sqft)" name="sqft" type="number" value={form.sqft} onChange={handleChange} />
        <Field label="占地面积" name="lotSize" type="number" value={form.lotSize} onChange={handleChange} />
      </Section>

      <Section title="代币与定价">
        <Field label="房产总值 ($)" name="totalValue" type="number" value={form.totalValue} onChange={handleChange} required />
        <Field label="代币单价 ($)" name="tokenPrice" type="number" value={form.tokenPrice} onChange={handleChange} />
        <Field label="年化收益 (%)" name="apy" type="number" value={form.apy} onChange={handleChange} />
        <Field label="代币总量" name="totalTokens" type="number" value={form.totalTokens} onChange={handleChange} />
        <Field label="已售代币" name="soldTokens" type="number" value={form.soldTokens} onChange={handleChange} />
        <Field label="月租金 ($)" name="monthlyRent" type="number" value={form.monthlyRent} onChange={handleChange} />
        <Field label="认购截止" name="dealDeadline" value={form.dealDeadline} onChange={handleChange} placeholder="2026-06-01T23:59:59Z" />
      </Section>

      <Section title="估值信息">
        <Field label="土地价值" name="landValue" type="number" value={form.landValue} onChange={handleChange} />
        <Field label="建筑价值" name="buildingValue" type="number" value={form.buildingValue} onChange={handleChange} />
        <Field label="改良价值" name="improvementValue" type="number" value={form.improvementValue} onChange={handleChange} />
        <Field label="市场增值" name="marketAppreciation" type="number" value={form.marketAppreciation} onChange={handleChange} />
        <Field label="评估总额" name="assessedTotal" type="number" value={form.assessedTotal} onChange={handleChange} />
        <Field label="评估日期" name="valuationDate" value={form.valuationDate} onChange={handleChange} placeholder="2025-12-15" />
        <Field label="评估机构" name="appraiser" value={form.appraiser} onChange={handleChange} />
      </Section>

      <Section title="租金分析">
        <Field label="月毛租金" name="grossRentMonthly" type="number" value={form.grossRentMonthly} onChange={handleChange} />
        <Field label="物业管理费" name="propertyMgmtFee" type="number" value={form.propertyMgmtFee} onChange={handleChange} />
        <Field label="月保险费" name="insuranceMonthly" type="number" value={form.insuranceMonthly} onChange={handleChange} />
        <Field label="月房产税" name="propertyTaxMonthly" type="number" value={form.propertyTaxMonthly} onChange={handleChange} />
        <Field label="月维护费" name="maintenanceMonthly" type="number" value={form.maintenanceMonthly} onChange={handleChange} />
        <Field label="月净租金" name="netRentMonthly" type="number" value={form.netRentMonthly} onChange={handleChange} />
      </Section>

      <Section title="区块链信息">
        <Field label="代币标准" name="tokenStandard" value={form.tokenStandard} onChange={handleChange} />
        <Field label="区块链网络" name="blockchain" value={form.blockchain} onChange={handleChange} />
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1.5">合约地址</label>
          <div className="flex gap-2">
            <input
              name="contractAddress"
              value={form.contractAddress}
              onChange={handleChange}
              className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white font-mono text-xs placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="留空则自动生成"
            />
            <button
              type="button"
              onClick={() => {
                const bytes = new Uint8Array(20)
                crypto.getRandomValues(bytes)
                const addr = '0x' + Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')
                setForm((prev) => ({ ...prev, contractAddress: addr }))
              }}
              className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              生成地址
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">完整的以太坊格式地址（0x + 40位十六进制）</p>
        </div>
        <Field label="租金开始日" name="rentStartDate" value={form.rentStartDate} onChange={handleChange} placeholder="2026-05-01" />
      </Section>

      <Section title="图片上传">
        <div className="col-span-2">
          <ImageUpload
            label="主图"
            value={form.imageUrl}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
          />
        </div>
        <div className="col-span-2">
          <GalleryUpload
            value={(() => { try { return JSON.parse(form.gallery) } catch { return [] } })()}
            onChange={(urls) => setForm((prev) => ({ ...prev, gallery: JSON.stringify(urls) }))}
          />
        </div>
      </Section>

      <Section title="标签与亮点">
        <Field label="标签 (逗号分隔)" name="tags" value={(() => { try { return JSON.parse(form.tags).join(', ') } catch { return form.tags } })()} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm((prev) => ({ ...prev, tags: JSON.stringify(e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean)) }))} className="col-span-2" placeholder="高收益, 稳定租约" />
        <Field label="亮点 (逗号分隔)" name="highlights" value={(() => { try { return JSON.parse(form.highlights).join(', ') } catch { return form.highlights } })()} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm((prev) => ({ ...prev, highlights: JSON.stringify(e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean)) }))} className="col-span-2" placeholder="已签3年长期租约, 智能家居系统" />
      </Section>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-medium rounded-lg transition-colors"
        >
          {loading ? '保存中...' : isEdit ? '保存修改' : '创建房产'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium rounded-lg transition-colors"
        >
          取消
        </button>
      </div>
    </form>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
      <h3 className="text-base font-semibold text-white mb-4">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
    </div>
  )
}

function Field({
  label,
  className = '',
  ...props
}: {
  label: string
  className?: string
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
      <input
        {...props}
        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}
