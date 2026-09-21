"""Index knowledge base markdown files into the vector database."""
import os
import sys
import sqlite3
import struct
import requests

EMBEDDING_URL = os.environ.get('EMBEDDING_SERVICE_URL', 'http://localhost:5100')
CHUNK_SIZE = 500
CHUNK_OVERLAP = 50
KB_DIR = os.path.join(os.path.dirname(__file__), '..', 'knowledge-base')
DB_PATH = os.path.join(os.path.dirname(__file__), '..', 'prisma', 'vectors.db')


def split_into_chunks(text: str) -> list[str]:
    import re
    cleaned = re.sub(r'\n{3,}', '\n\n', text).strip()
    if len(cleaned) <= CHUNK_SIZE:
        return [cleaned]

    chunks = []
    start = 0
    while start < len(cleaned):
        end = start + CHUNK_SIZE
        if end < len(cleaned):
            last_nl = cleaned.rfind('\n', start + int(CHUNK_SIZE * 0.5), end)
            last_period = cleaned.rfind('。', start + int(CHUNK_SIZE * 0.5), end)
            last_dot = cleaned.rfind('. ', start + int(CHUNK_SIZE * 0.5), end)
            bp = max(last_nl, last_period, last_dot)
            if bp > start:
                end = bp + 1
        else:
            end = len(cleaned)

        chunk = cleaned[start:end].strip()
        if len(chunk) > 20:
            chunks.append(chunk)
        start = end - CHUNK_OVERLAP
        if start >= len(cleaned):
            break

    return chunks


def get_embedding(text: str) -> list[float]:
    res = requests.post(f'{EMBEDDING_URL}/embed', json={'text': text})
    res.raise_for_status()
    return res.json()['embedding']


def float_list_to_bytes(floats: list[float]) -> bytes:
    return struct.pack(f'{len(floats)}f', *floats)


def main():
    conn = sqlite3.connect(DB_PATH)
    conn.execute('''CREATE TABLE IF NOT EXISTS embeddings (
        id TEXT PRIMARY KEY,
        source_type TEXT NOT NULL,
        source_id TEXT NOT NULL,
        content TEXT NOT NULL,
        vector BLOB NOT NULL,
        created_at TEXT DEFAULT (datetime('now'))
    )''')
    conn.execute('CREATE INDEX IF NOT EXISTS idx_source ON embeddings(source_type, source_id)')

    # Clear old knowledge entries
    conn.execute("DELETE FROM embeddings WHERE source_type = 'knowledge'")
    conn.commit()

    files = [f for f in os.listdir(KB_DIR) if f.endswith('.md') or f.endswith('.txt')]
    print(f'[RAG] Found {len(files)} knowledge base files')

    total_chunks = 0
    for file in sorted(files):
        filepath = os.path.join(KB_DIR, file)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        chunks = split_into_chunks(content)
        print(f'[RAG] {file}: {len(chunks)} chunks')

        for i, chunk in enumerate(chunks):
            vector = get_embedding(chunk)
            vector_bytes = float_list_to_bytes(vector)
            conn.execute(
                'INSERT OR REPLACE INTO embeddings (id, source_type, source_id, content, vector) VALUES (?, ?, ?, ?, ?)',
                (f'kb_{file}_{i}', 'knowledge', file, chunk, vector_bytes)
            )
            total_chunks += 1

        conn.commit()

    conn.close()
    print(f'[RAG] Done! Indexed {total_chunks} chunks from {len(files)} files.')


if __name__ == '__main__':
    main()
