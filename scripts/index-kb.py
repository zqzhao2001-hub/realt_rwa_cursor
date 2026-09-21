"""Lightweight KB indexer that runs inside the embedding service process."""
import os
import re
import sys
import sqlite3
import struct

# Add parent dir to find embedding service
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'embedding-service'))

KB_DIR = os.path.join(os.path.dirname(__file__), '..', 'knowledge-base')
DB_PATH = os.path.join(os.path.dirname(__file__), '..', 'prisma', 'vectors.db')


def split_chunks(text, size=500):
    cleaned = re.sub(r'\n{3,}', '\n\n', text).strip()
    if len(cleaned) <= size:
        return [cleaned]
    chunks = []
    start = 0
    while start < len(cleaned):
        end = min(start + size, len(cleaned))
        if end < len(cleaned):
            bp = max(
                cleaned.rfind('\n', start + 200, end),
                cleaned.rfind('。', start + 200, end),
                cleaned.rfind('. ', start + 200, end),
            )
            if bp > start:
                end = bp + 1
        chunk = cleaned[start:end].strip()
        if len(chunk) > 20:
            chunks.append(chunk)
        start = end - 50
        if start >= len(cleaned):
            break
    return chunks


def main():
    from sentence_transformers import SentenceTransformer
    model = SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')

    conn = sqlite3.connect(DB_PATH)
    conn.execute('''CREATE TABLE IF NOT EXISTS embeddings (
        id TEXT PRIMARY KEY,
        source_type TEXT NOT NULL,
        source_id TEXT NOT NULL,
        content TEXT NOT NULL,
        vector BLOB NOT NULL,
        created_at TEXT DEFAULT (datetime('now'))
    )''')
    conn.execute("CREATE INDEX IF NOT EXISTS idx_source ON embeddings(source_type, source_id)")
    conn.execute("DELETE FROM embeddings WHERE source_type = 'knowledge'")
    conn.commit()

    files = sorted([f for f in os.listdir(KB_DIR) if f.endswith('.md') or f.endswith('.txt')])
    print(f'[RAG KB] Found {len(files)} files')

    total = 0
    for file in files:
        filepath = os.path.join(KB_DIR, file)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        chunks = split_chunks(content)
        print(f'[RAG KB] {file}: {len(chunks)} chunks', end=' ')

        for i, chunk in enumerate(chunks):
            vec = model.encode(chunk, normalize_embeddings=True).tolist()
            vec_bytes = struct.pack(f'{len(vec)}f', *vec)
            conn.execute(
                'INSERT OR REPLACE INTO embeddings (id, source_type, source_id, content, vector) VALUES (?, ?, ?, ?, ?)',
                (f'kb_{file}_{i}', 'knowledge', file, chunk, vec_bytes)
            )
            total += 1

        conn.commit()
        print('✓')

    conn.close()
    print(f'[RAG KB] Done! {total} chunks indexed.')


if __name__ == '__main__':
    main()
