from flask import Flask, request, jsonify
from sentence_transformers import SentenceTransformer

app = Flask(__name__)

# 多语言 embedding 模型（384维，内存友好，中英文都支持）
embedding_model = SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')

# Rerank 模型延迟加载（节省内存）
_rerank_model = None

def get_rerank_model():
    global _rerank_model
    if _rerank_model is None:
        from sentence_transformers import CrossEncoder
        _rerank_model = CrossEncoder('cross-encoder/mmarco-mMiniLMv2-L12-H384-v1')
    return _rerank_model

@app.route('/embed', methods=['POST'])
def embed():
    data = request.json
    text = data.get('text', '')
    
    if isinstance(text, list):
        embeddings = embedding_model.encode(text, normalize_embeddings=True).tolist()
    else:
        embeddings = embedding_model.encode([text], normalize_embeddings=True).tolist()[0]
    
    return jsonify({'embedding': embeddings})

@app.route('/rerank', methods=['POST'])
def rerank():
    data = request.json
    query = data.get('query', '')
    documents = data.get('documents', [])
    top_k = data.get('top_k', 5)

    rerank_model = get_rerank_model()
    pairs = [(query, doc) for doc in documents]
    scores = rerank_model.predict(pairs).tolist()

    scored = sorted(zip(documents, scores), key=lambda x: x[1], reverse=True)
    results = [{'document': doc, 'score': score} for doc, score in scored[:top_k]]

    return jsonify({'results': results})

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok',
        'embedding_model': 'paraphrase-multilingual-MiniLM-L12-v2',
        'rerank_model': 'cross-encoder/mmarco-mMiniLMv2-L12-H384-v1 (lazy)',
        'dimensions': 384
    })

if __name__ == '__main__':
    print('[Embedding Service] Loading model...')
    embedding_model.encode(['test'])
    print('[Embedding Service] Ready! Running on http://localhost:5100')
    app.run(host='0.0.0.0', port=5100)
