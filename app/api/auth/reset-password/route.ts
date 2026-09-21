import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const { email, code, newPassword } = await request.json()

  if (!email || !code || !newPassword) {
    return NextResponse.json({ error: '请填写所有字段' }, { status: 400 })
  }

  if (newPassword.length < 6) {
    return NextResponse.json({ error: '新密码至少需要6位' }, { status: 400 })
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
    return NextResponse.json({ error: '验证码无效或已过期' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ error: '用户不存在' }, { status: 404 })
  }

  await prisma.verificationCode.update({
    where: { id: verificationCode.id },
    data: { used: true },
  })

  const hashedPassword = await hash(newPassword, 12)
  await prisma.user.update({
    where: { email },
    data: { password: hashedPassword },
  })

  return NextResponse.json({ success: true, message: '密码已重置，请重新登录' })
}
