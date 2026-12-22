"""
CLI entry point: the ONLY place that knows about concrete implementations.

Everything above this layer (application, domain) has no idea it's running
with TF-IDF + FAISS + Claude Haiku specifically. This file picks those
concrete pieces and wires them into the use cases. To swap an
implementation (e.g. TfidfEmbedder -> a real sentence-transformers
embedder), change the import and the constructor call here, nothing else.

Usage:
    uv run python -m portfolio.rag.interfaces.cli ingest
    uv run python -m portfolio.rag.interfaces.cli ask "How many years of AWS experience does Juniel have?"
    uv run python -m portfolio.rag.interfaces.cli ask   # interactive loop
"""

import os
import sys
from dotenv import load_dotenv

from portfolio.rag.application.answer_question import AnswerQuestionUseCase
from portfolio.rag.application.evaluate_fit import EvaluateFitUseCase
from portfolio.rag.application.ingest_resume import IngestResumeUseCase
from portfolio.rag.infrastructure.embedders.sentence_transformer_embedder import SentenceTransformerEmbedder
from portfolio.rag.infrastructure.langchain_text_splitter import LangchainTextSplitter
from portfolio.rag.infrastructure.llm.claude_haiku import ClaudeHaikuAnswerGenerator
from portfolio.rag.infrastructure.llm.cluade_haiku_fit_evaluator import ClaudeHaikuFitEvaluator
from portfolio.rag.infrastructure.vectorstores.faiss_store import FaissVectorStore

load_dotenv()

DATA_DIR = "data"
RESUME_PATH = os.path.join(DATA_DIR, "resume.txt")
INDEX_PATH = os.path.join(DATA_DIR, "faiss_index")
VECTORIZER_PATH = os.path.join(DATA_DIR, "sentence_transformer_model.pkl")


def _build_embedder() -> SentenceTransformerEmbedder:
    embedder = SentenceTransformerEmbedder()
    return embedder


def cmd_ingest() -> None:
    with open(RESUME_PATH, "r") as f:
        raw_text = f.read()

    splitter = LangchainTextSplitter()
    embedder = SentenceTransformerEmbedder()
    vector_store = FaissVectorStore()

    use_case = IngestResumeUseCase(splitter, embedder, vector_store)
    num_chunks = use_case.execute(raw_text)

    vector_store.save(INDEX_PATH)
    print(f"Ingested {num_chunks} chunks into {INDEX_PATH}")


def cmd_ask(question: str | None) -> None:
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("ERROR: set ANTHROPIC_API_KEY first.")
        sys.exit(1)

    embedder = _build_embedder()
    vector_store = FaissVectorStore()
    vector_store.load(INDEX_PATH)
    generator = ClaudeHaikuAnswerGenerator()

    use_case = AnswerQuestionUseCase(embedder, vector_store, generator)

    if question:
        answer = use_case.execute(question)
        print(answer.text)
        return

    print("Resume RAG assistant. Type a question, or 'quit' to exit.\n")
    while True:
        q = input("Q: ").strip()
        if q.lower() in ("quit", "exit"):
            break
        if not q:
            continue
        answer = use_case.execute(q)
        print(answer.text)
        print()


def cmd_evaluate(jd_path: str) -> None:
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("ERROR: set ANTHROPIC_API_KEY first.")
        sys.exit(1)

    with open(RESUME_PATH, "r") as f:
        resume = f.read()

    with open(jd_path, "r") as f:
        job_description = f.read()

    evaluator = ClaudeHaikuFitEvaluator()
    use_case = EvaluateFitUseCase(evaluator)
    evaluation = use_case.execute(resume, job_description)
    print(evaluation.text)

def main() -> None:
    if len(sys.argv) < 2 or sys.argv[1] not in ("ingest", "ask", "evaluate"):
        print("Usage: cli.py ingest | cli.py ask [question]")
        sys.exit(1)

    command = sys.argv[1]
    if command == "ingest":
        cmd_ingest()
    elif command == "ask":
        question = " ".join(sys.argv[2:]) if len(sys.argv) > 2 else None
        cmd_ask(question)
    elif command == "evaluate":
        if len(sys.argv) < 3:
            print("Usage: cli.py evaluate [jd_path]")
            sys.exit(1)
        jd_path = sys.argv[2]
        cmd_evaluate(jd_path)


if __name__ == "__main__":
    main()
