import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { jwtVerify } from 'jose'
import { prisma } from '@/lib/prisma'
import { parseDocument, getSupportedExtensions } from '@/lib/rag/document-parser'
import { getEmbedding } from '@/lib/rag/llm'
import { storeEmbedding, deleteBySource } from '@/lib/rag/vector-store'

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

export async function POST(request: Request) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: '未授权' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const category = (formData.get('category') as string) || 'general'

    if (!file) {
      return NextResponse.json({ error: '请上传文件' }, { status: 400 })
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || ''
    if (!getSupportedExtensions().includes(ext)) {
      return NextResponse.json(
        { error: `不支持的格式 .${ext}，支持: ${getSupportedExtensions().join(', ')}` },
        { status: 400 }
      )
    }

    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json({ error: '文件不能超过 20MB' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const { chunks } = await parseDocument(buffer, file.name)

    const doc = await prisma.document.create({
      data: {
        filename: file.name,
        type: ext,
        category,
        size: file.size,
        chunks: chunks.length,
        status: 'indexing',
      },
    })

    for (let i = 0; i < chunks.length; i++) {
      const vector = await getEmbedding(chunks[i])
      storeEmbedding(
        `doc_${doc.id}_chunk_${i}`,
        'document',
        doc.id,
        chunks[i],
        vector
      )
    }

    await prisma.document.update({
      where: { id: doc.id },
      data: { status: 'indexed' },
    })

    return NextResponse.json({
      message: `文档 "${file.name}" 上传成功，已分为 ${chunks.length} 个片段并向量化`,
      document: doc,
    })
  } catch (error) {
    console.error('[Doc Upload Error]', error)
    return NextResponse.json({ error: '文档处理失败' }, { status: 500 })
  }
}

export async function GET() {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: '未授权' }, { status: 401 })
  }

  const documents = await prisma.document.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(documents)
}

export async function DELETE(request: Request) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: '未授权' }, { status: 401 })
  }

  const { id } = await request.json()
  if (!id) {
    return NextResponse.json({ error: '请提供文档 ID' }, { status: 400 })
  }

  deleteBySource('document', id)
  await prisma.document.delete({ where: { id } })

  return NextResponse.json({ message: '文档已删除' })
}
