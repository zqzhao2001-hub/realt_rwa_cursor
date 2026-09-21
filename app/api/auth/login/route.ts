import { NextResponse } from 'next/server'
import { compare } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { signUserToken, USER_COOKIE } from '@/lib/user-auth'

export async function POST(request: Request) {
  const { email, password } = await request.json()

  if (!email || !password) {
    return NextResponse.json(
      { error: '请输入邮箱和密码' },
      { status: 400 }
    )
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !(await compare(password, user.password))) {
    return NextResponse.json(
      { error: '邮箱或密码错误' },
      { status: 401 }
    )
  }

  const token = await signUserToken({
    id: user.id,
    uid: user.uid,
    email: user.email,
    nickname: user.nickname,
  })

  const response = NextResponse.json({
    success: true,
    user: { uid: user.uid, email: user.email, nickname: user.nickname },
  })

  response.cookies.set(USER_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  })

  return response
}
