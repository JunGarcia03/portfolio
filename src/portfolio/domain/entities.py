"""
Domain entities: plain data structures with zero third-party imports.

These describe *what the business is about* (a chunk of resume text, a
question, an answer), not how anything is stored, embedded, or generated.
If you deleted every other file in this project, these would still make
sense on their own.
"""

from dataclasses import dataclass, field
from datetime import datetime

@dataclass(frozen=True)
class Chunk:
    """A piece of source text, plus a stable id so we can refer back to it."""

    id: str
    text: str


@dataclass(frozen=True)
class RetrievedChunk:
    """A chunk that was retrieved for a query, with its similarity score."""

    chunk: Chunk
    score: float


@dataclass(frozen=True)
class Answer:
    """The final answer returned to whoever asked the question."""

    text: str
    source_chunks: list[Chunk] = field(default_factory=list)
    show_contact: bool = False


@dataclass(frozen=True)
class Evaluation:
    """The evaluation of whether a Job Description is a good fit for a Resume."""

    text: str

@dataclass(frozen=True)
class StoredMessage:
    """A single message in a saved conversation."""

    role: str
    content: str
    created_at: datetime
    intent: str | None = None