import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const property = await prisma.property.findUnique({ where: { id } })
  if (!property) {
    return NextResponse.json({ error: '房产不存在' }, { status: 404 })
  }
  return NextResponse.json(property)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const data = await request.json()
  const property = await prisma.property.update({
    where: { id },
    data,
  })
  return NextResponse.json(property)
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  await prisma.property.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
