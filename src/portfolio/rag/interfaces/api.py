import os
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from contextlib import asynccontextmanager

from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from pydantic import BaseModel
from src.portfolio.utils.logger import logger

from portfolio.rag.application.answer_question import AnswerQuestionUseCase
from portfolio.rag.application.evaluate_fit import EvaluateFitUseCase
from portfolio.rag.infrastructure.embedders.sentence_transformer_embedder import SentenceTransformerEmbedder
from portfolio.rag.infrastructure.llm.claude_haiku import ClaudeHaikuAnswerGenerator
from portfolio.rag.infrastructure.llm.cluade_haiku_fit_evaluator import ClaudeHaikuFitEvaluator
from portfolio.rag.infrastructure.vectorstores.faiss_store import FaissVectorStore



load_dotenv()

DATA_DIR = "data"
RESUME_PATH = os.path.join("data", "resume.txt")
INDEX_PATH = os.path.join("data", "faiss_index")

class ChunkOut(BaseModel):
    id: str
    text: str

class AskResponse(BaseModel):
    answer: str
    source_chunks: list[ChunkOut]

class AskRequest(BaseModel):
    question: str

class EvaluateFitRequest(BaseModel):
    job_description: str

class FitResponse(BaseModel):
    evaluation: str

@asynccontextmanager
async def lifespan(app: FastAPI):
    if not os.environ.get("ANTHROPIC_API_KEY"):
        raise RuntimeError("ANTHROPIC_API_KEY environment variable is not set.")

    with open(RESUME_PATH, "r") as f:
        raw_text = f.read()

    embedder = SentenceTransformerEmbedder()
    vector_store = FaissVectorStore()
    vector_store.load(INDEX_PATH)

    ask_generator = ClaudeHaikuAnswerGenerator()
    evaluator = ClaudeHaikuFitEvaluator()

    ask_use_case = AnswerQuestionUseCase(embedder, vector_store, ask_generator)
    fit_evaluate_use_case = EvaluateFitUseCase(evaluator)

    app.state.answer_use_case = ask_use_case
    app.state.evaluate_use_case = fit_evaluate_use_case
    app.state.resume_text = raw_text

    logger.info(
        "Application initialized successfully.",
        port=8000,
        env=os.environ.get("NODE_ENV", "development"),
    )
    yield

app = FastAPI(title="Portfolio RAG API", version="0.1.0", lifespan=lifespan)
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS Middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check route
@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/ask", response_model=AskResponse)
@limiter.limit("5/minute")  # Limit to 5 requests per minute per IP
async def ask_question(payload: AskRequest, request: Request) -> AskResponse:
    use_case = request.app.state.answer_use_case
    answer = use_case.execute(payload.question)

    return AskResponse(
        answer=answer.text,
        source_chunks=[ChunkOut(id=chunk.id, text=chunk.text) for chunk in answer.source_chunks],
    )    


@app.post("/evaluate_fit", response_model=FitResponse)
async def evaluate(payload: EvaluateFitRequest, request: Request) -> FitResponse:
    use_case = request.app.state.evaluate_use_case
    fit_evaluation = use_case.execute(request.app.state.resume_text, payload.job_description)

    return FitResponse(evaluation=fit_evaluation.text)