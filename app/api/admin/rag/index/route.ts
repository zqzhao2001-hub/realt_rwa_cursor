import { NextResponse } from 'next/server'
import { indexAllProperties } from '@/lib/rag/indexer'
import { cookies } from 'next/headers'
import { jwtVerify } from 'jose'

async function verifyAdmin() {
  const cookieStore = await cookies()
  const token = cookieStore.get('admin_token')?.value
  if (!token) return false

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET)
    await jwtVerify(token, secret)
    return true
  } catch {
    return false
  }
}

export async function POST() {
  const isAdmin = await verifyAdmin()
  if (!isAdmin) {
    return NextResponse.json({ error: '未授权访问' }, { status: 401 })
  }

  try {
    const count = await indexAllProperties()
    return NextResponse.json({ message: `成功索引 ${count} 个房产`, count })
  } catch (error) {
    console.error('[Index Error]', error)
    return NextResponse.json({ error: '索引失败' }, { status: 500 })
  }
}
