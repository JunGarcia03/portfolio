"""
FAISS vector store: implements the VectorStore port using raw faiss.

We talk to faiss directly here (not through langchain_community's FAISS
wrapper) so this adapter is a thin, easy-to-reason-about translation layer:
vectors in, nearest neighbors out. The chunks themselves are kept in a
parallel list and pickled alongside the FAISS index, since FAISS only
stores vectors and integer ids, not arbitrary text.
"""

import os
import pickle

import faiss
import numpy as np

from portfolio.rag.domain.entities import Chunk, RetrievedChunk
from portfolio.rag.domain.ports import VectorStore


class FaissVectorStore(VectorStore):
    def __init__(self):
        self._index: faiss.Index | None = None
        self._chunks: list[Chunk] = []

    def add(self, chunks: list[Chunk], vectors: list[list[float]]) -> None:
        matrix = np.array(vectors, dtype="float32")
        if self._index is None:
            dimension = matrix.shape[1]
            self._index = faiss.IndexFlatL2(dimension)
        self._index.add(matrix)
        self._chunks.extend(chunks)

    def search(self, query_vector: list[float], k: int) -> list[RetrievedChunk]:
        if self._index is None or self._index.ntotal == 0:
            return []

        query = np.array([query_vector], dtype="float32")
        k = min(k, self._index.ntotal)
        distances, indices = self._index.search(query, k)

        results = []
        for distance, idx in zip(distances[0], indices[0]):
            if idx == -1:
                continue
            # L2 distance: smaller is more similar. Convert to a similarity-ish
            # score (not calibrated/normalized, just useful for ranking/debugging).
            score = 1.0 / (1.0 + float(distance))
            results.append(RetrievedChunk(chunk=self._chunks[idx], score=score))
        return results

    def save(self, path: str) -> None:
        os.makedirs(path, exist_ok=True)
        faiss.write_index(self._index, os.path.join(path, "index.faiss"))
        with open(os.path.join(path, "chunks.pkl"), "wb") as f:
            pickle.dump(self._chunks, f)

    def load(self, path: str) -> None:
        self._index = faiss.read_index(os.path.join(path, "index.faiss"))
        with open(os.path.join(path, "chunks.pkl"), "rb") as f:
            self._chunks = pickle.load(f)
