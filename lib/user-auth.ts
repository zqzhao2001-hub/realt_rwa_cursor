import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || 'realt-rwa-admin-secret-key-change-in-production'
)

const USER_COOKIE = 'user_token'

export async function signUserToken(payload: { id: string; uid: string; email: string; nickname: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('30d')
    .sign(secret)
}

export async function verifyUserToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as { id: string; uid: string; email: string; nickname: string }
  } catch {
    return null
  }
}

export async function getUserSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(USER_COOKIE)?.value
  if (!token) return null
  return verifyUserToken(token)
}

export { USER_COOKIE }
