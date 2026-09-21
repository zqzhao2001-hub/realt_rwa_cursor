const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function generateUid(): string {
  const prefix = 'U'
  let code = ''
  for (let i = 0; i < 7; i++) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)]
  }
  return prefix + code
}
