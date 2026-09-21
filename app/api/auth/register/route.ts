import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { signUserToken, USER_COOKIE } from '@/lib/user-auth'
import { generateUid } from '@/lib/uid'

export async function POST(request: Request) {
  const { email, password, nickname, code } = await request.json()

  if (!email || !password || !nickname || !code) {
    return NextResponse.json(
      { error: '请填写所有必填字段' },
      { status: 400 }
    )
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: '密码至少需要6位' },
      { status: 400 }
    )
  }

  const verificationCode = await prisma.verificationCode.findFirst({
    where: {
      email,
      code,
      used: false,
      expiresAt: { gte: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  })

  if (!verificationCode) {
    return NextResponse.json(
      { error: '验证码无效或已过期' },
      { status: 400 }
    )
  }

  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) {
    return NextResponse.json(
      { error: '该邮箱已注册' },
      { status: 409 }
    )
  }

  await prisma.verificationCode.update({
    where: { id: verificationCode.id },
    data: { used: true },
  })

  const hashedPassword = await hash(password, 12)

  let uid = generateUid()
  while (await prisma.user.findUnique({ where: { uid } })) {
    uid = generateUid()
  }

  const user = await prisma.user.create({
    data: { uid, email, password: hashedPassword, nickname },
  })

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
