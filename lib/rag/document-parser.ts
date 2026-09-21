import * as pdfParse from 'pdf-parse'
import * as mammoth from 'mammoth'

export interface ParsedDocument {
  text: string
  chunks: string[]
}

const CHUNK_SIZE = 500
const CHUNK_OVERLAP = 50

export async function parseDocument(buffer: Buffer, filename: string): Promise<ParsedDocument> {
  const ext = filename.split('.').pop()?.toLowerCase() || ''
  let text = ''

  switch (ext) {
    case 'pdf':
      text = await parsePDF(buffer)
      break
    case 'docx':
      text = await parseDOCX(buffer)
      break
    case 'txt':
    case 'md':
    case 'markdown':
      text = buffer.toString('utf-8')
      break
    default:
      throw new Error(`不支持的文件格式: .${ext}`)
  }

  const chunks = splitIntoChunks(text)
  return { text, chunks }
}

async function parsePDF(buffer: Buffer): Promise<string> {
  const pdf = (pdfParse as any).default || pdfParse
  const data = await pdf(buffer)
  return data.text
}

async function parseDOCX(buffer: Buffer): Promise<string> {
  const m = (mammoth as any).default || mammoth
  const result = await m.extractRawText({ buffer })
  return result.value
}

function splitIntoChunks(text: string): string[] {
  const cleaned = text.replace(/\n{3,}/g, '\n\n').trim()
  if (cleaned.length <= CHUNK_SIZE) return [cleaned]

  const chunks: string[] = []
  let start = 0

  while (start < cleaned.length) {
    let end = start + CHUNK_SIZE

    if (end < cleaned.length) {
      const lastNewline = cleaned.lastIndexOf('\n', end)
      const lastPeriod = cleaned.lastIndexOf('。', end)
      const lastDot = cleaned.lastIndexOf('. ', end)
      const breakPoint = Math.max(lastNewline, lastPeriod, lastDot)
      if (breakPoint > start + CHUNK_SIZE * 0.5) {
        end = breakPoint + 1
      }
    } else {
      end = cleaned.length
    }

    const chunk = cleaned.slice(start, end).trim()
    if (chunk.length > 20) {
      chunks.push(chunk)
    }

    start = end - CHUNK_OVERLAP
    if (start >= cleaned.length) break
  }

  return chunks
}

export function getSupportedExtensions(): string[] {
  return ['pdf', 'txt', 'md', 'markdown', 'docx']
}
