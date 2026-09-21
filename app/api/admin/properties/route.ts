import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateContractAddress } from '@/lib/contract'

export async function GET() {
  const properties = await prisma.property.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(properties)
}

export async function POST(request: Request) {
  const data = await request.json()

  if (!data.contractAddress) {
    data.contractAddress = generateContractAddress()
  }

  const property = await prisma.property.create({ data })
  return NextResponse.json(property, { status: 201 })
}
