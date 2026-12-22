"""
Use case: ingest a resume's raw text into the vector store.

This only knows about domain entities and ports (TextSplitter, Embedder,
VectorStore). It has no idea whether the splitter is LangChain's, whether
the embedder is TF-IDF or a neural model, or whether the vector store is
FAISS or something else. That's the point: this logic doesn't change when
those details change.
"""

from portfolio.rag.domain.entities import Chunk
from portfolio.rag.domain.ports import Embedder, TextSplitter, VectorStore


class IngestResumeUseCase:
    def __init__(
        self,
        splitter: TextSplitter,
        embedder: Embedder,
        vector_store: VectorStore,
    ):
        self._splitter = splitter
        self._embedder = embedder
        self._vector_store = vector_store

    def execute(self, raw_text: str) -> int:
        """Splits, embeds, and stores the text. Returns the number of chunks created."""
        texts = self._splitter.split(raw_text)
        chunks = [Chunk(id=str(i), text=t) for i, t in enumerate(texts)]

        vectors = self._embedder.embed_documents([c.text for c in chunks])
        self._vector_store.add(chunks, vectors)

        return len(chunks)
