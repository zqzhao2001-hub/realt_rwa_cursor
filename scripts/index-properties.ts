import 'dotenv/config'
import { indexAllProperties } from '../lib/rag/indexer'

async function main() {
  console.log('[RAG] Starting property indexing...')
  const count = await indexAllProperties()
  console.log(`[RAG] Done! Indexed ${count} properties.`)
  process.exit(0)
}

main().catch(err => {
  console.error('[RAG] Indexing failed:', err)
  process.exit(1)
})
