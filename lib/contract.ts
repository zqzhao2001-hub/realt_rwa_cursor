import { randomBytes } from 'crypto'

export function generateContractAddress(): string {
  const bytes = randomBytes(20)
  return '0x' + bytes.toString('hex')
}
