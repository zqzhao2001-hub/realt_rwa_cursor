import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { PropertyForm } from '@/components/admin/PropertyForm'

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const property = await prisma.property.findUnique({ where: { id } })

  if (!property) notFound()

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">编辑房产</h1>
      <PropertyForm initialData={property} propertyId={property.id} />
    </div>
  )
}
