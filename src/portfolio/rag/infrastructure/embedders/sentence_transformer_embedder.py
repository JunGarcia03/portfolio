"""
Sentence Transformer Embedder, implements the Embedder port using langchain_huggingface's HuggingFaceEmbeddings under the hood.
"""

from langchain_huggingface import HuggingFaceEmbeddings
from portfolio.rag.domain.ports import Embedder

class SentenceTransformerEmbedder(Embedder):
    def __init__(self):
        self._embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        return self._embeddings.embed_documents(texts)

    def embed_query(self, text: str) -> list[float]:
        return self._embeddings.embed_query(text)