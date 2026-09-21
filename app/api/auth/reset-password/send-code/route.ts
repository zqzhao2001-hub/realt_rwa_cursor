import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { prisma } from '@/lib/prisma'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY || 'placeholder')
}

function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function POST(request: Request) {
  const { email } = await request.json()

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: '请输入有效的邮箱地址' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ error: '该邮箱未注册' }, { status: 404 })
  }

  const recentCode = await prisma.verificationCode.findFirst({
    where: {
      email,
      createdAt: { gte: new Date(Date.now() - 60 * 1000) },
    },
  })
  if (recentCode) {
    return NextResponse.json({ error: '请60秒后再试' }, { status: 429 })
  }

  const code = generateCode()
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

  await prisma.verificationCode.create({
    data: { email, code, expiresAt },
  })

  try {
    await getResend().emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'RealEstateX <noreply@blockmind.live>',
      to: email,
      subject: 'RealEstateX 密码重置验证码',
      html: `
        <div style="font-family: sans-serif; max-width: 400px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #333; margin-bottom: 16px;">密码重置验证码</h2>
          <p style="color: #666; font-size: 14px;">您正在重置密码，验证码如下：</p>
          <div style="background: #f5f5f5; padding: 16px; border-radius: 8px; text-align: center; margin: 16px 0;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 4px; color: #e85d04;">${code}</span>
          </div>
          <p style="color: #999; font-size: 12px;">验证码10分钟内有效，请勿泄露给他人。</p>
          <p style="color: #999; font-size: 12px;">如果您没有发起此操作，请忽略此邮件。</p>
        </div>
      `,
    })
  } catch {
    return NextResponse.json({ error: '邮件发送失败，请稍后再试' }, { status: 500 })
  }

  return NextResponse.json({ success: true, message: '验证码已发送' })
}
