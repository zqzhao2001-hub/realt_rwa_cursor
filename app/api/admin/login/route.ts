import { NextResponse } from 'next/server'
import { compare } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { signToken, COOKIE_NAME } from '@/lib/auth'

export async function POST(request: Request) {
  const { username, password } = await request.json()

  if (!username || !password) {
    return NextResponse.json(
      { error: '请输入用户名和密码' },
      { status: 400 }
    )
  }

  const admin = await prisma.admin.findUnique({
    where: { username },
  })

  if (!admin || !(await compare(password, admin.password))) {
    return NextResponse.json(
      { error: '用户名或密码错误' },
      { status: 401 }
    )
  }

  const token = await signToken({ id: admin.id, username: admin.username })

  const response = NextResponse.json({ success: true })
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  return response
}
