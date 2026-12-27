"""
Ports: abstract interfaces the application layer depends on.

Nothing here imports langchain, faiss, sklearn, or anthropic. These are
contracts. The infrastructure layer provides concrete classes that satisfy
them. This is what lets you swap TF-IDF for real embeddings, or FAISS for
something else, without touching application or domain code.
"""

from abc import ABC, abstractmethod

from portfolio.domain.entities import Chunk, RetrievedChunk, StoredMessage
from typing import Literal

class IntentClassifier(ABC):
    """Classifies raw user input as a general question, a job description, or
    off-topic/invalid input, so the application layer can route it correctly."""

    @abstractmethod
    def classify(self, text: str) -> Literal["question", "job_description", "off_topic"]: ...

class TextSplitter(ABC):
    """Splits raw text into chunks suitable for embedding."""

    @abstractmethod
    def split(self, text: str) -> list[str]: ...


class Embedder(ABC):
    """Turns text into vectors for similarity search."""

    @abstractmethod
    def embed_documents(self, texts: list[str]) -> list[list[float]]: ...

    @abstractmethod
    def embed_query(self, text: str) -> list[float]: ...


class VectorStore(ABC):
    """Stores chunk vectors and retrieves the most similar ones to a query."""

    @abstractmethod
    def add(self, chunks: list[Chunk], vectors: list[list[float]]) -> None: ...

    @abstractmethod
    def search(self, query_vector: list[float], k: int) -> list[RetrievedChunk]: ...

    @abstractmethod
    def save(self, path: str) -> None: ...

    @abstractmethod
    def load(self, path: str) -> None: ...


class AnswerGenerator(ABC):
    """Generates a final answer given a question and retrieved context."""

    @abstractmethod
    def generate(self, question: str, context: str) -> str: ...

class FitEvaluator(ABC):
    """Evaluates whether a Job Description is a good fit for a Resume."""

    @abstractmethod
    def evaluate(self, resume: str, job_description: str) -> str: ...

class ConversationRepository(ABC):
    """Persists and retrieves messages for a conversation session."""

    @abstractmethod
    async def ensure_session(self, session_id: str) -> None: ...

    @abstractmethod
    async def save_message(self, session_id: str, role: str, content: str, intent: str | None) -> None: ...

    @abstractmethod
    async def get_history(self, session_id: str) -> list[StoredMessage]: ...

    @abstractmethod
    async def save_company_name(self, session_id: str, company_name: str) -> None: ...

    @abstractmethod
    async def count_messages_today(self) -> int: ...