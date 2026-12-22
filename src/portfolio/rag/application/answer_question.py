"""
Use case: answer a question using retrieval-augmented generation.

The RAG pattern itself lives here: embed the question, retrieve the most
relevant chunks, hand them to the generator as context. Like ingest_resume,
this depends only on ports, never on concrete FAISS/TF-IDF/Claude code.
"""

from portfolio.rag.domain.entities import Answer
from portfolio.rag.domain.ports import AnswerGenerator, Embedder, VectorStore


class AnswerQuestionUseCase:
    def __init__(
        self,
        embedder: Embedder,
        vector_store: VectorStore,
        generator: AnswerGenerator,
        top_k: int = 4,
    ):
        self._embedder = embedder
        self._vector_store = vector_store
        self._generator = generator
        self._top_k = top_k

    def execute(self, question: str) -> Answer:
        query_vector = self._embedder.embed_query(question)
        retrieved = self._vector_store.search(query_vector, k=self._top_k)

        context = "\n\n---\n\n".join(r.chunk.text for r in retrieved)
        answer_text = self._generator.generate(question, context)

        return Answer(
            text=answer_text,
            source_chunks=[r.chunk for r in retrieved],
        )
