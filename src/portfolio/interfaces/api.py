import os
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from contextlib import asynccontextmanager

from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from pydantic import BaseModel
from portfolio.utils.logger import logger

from portfolio.infrastructure.db.pool import init_pool, close_pool

from portfolio.application.answer_question import AnswerQuestionUseCase
from portfolio.application.evaluate_fit import EvaluateFitUseCase
from portfolio.infrastructure.embedders.sentence_transformer_embedder import SentenceTransformerEmbedder
from portfolio.infrastructure.llm.claude_haiku import ClaudeHaikuAnswerGenerator
from portfolio.infrastructure.llm.cluade_haiku_fit_evaluator import ClaudeHaikuFitEvaluator
from portfolio.infrastructure.vectorstores.faiss_store import FaissVectorStore
from portfolio.application.route_and_answer_use_case import RouteAndAnswerUseCase
from portfolio.infrastructure.llm.cluade_haiku_intent_classifier import ClaudeHaikuIntentClassifier
from portfolio.infrastructure.db.postgres_conversation_repository import PostgresConversationRepository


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
    session_id: str | None = None
    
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

    classifier = ClaudeHaikuIntentClassifier()
    app.state.db_pool = await init_pool()
    app.state.conversation_repo = PostgresConversationRepository(app.state.db_pool)
    route_and_answer_use_case = RouteAndAnswerUseCase(
        classifier=classifier,
        answer_use_case=ask_use_case,
        fit_use_case=fit_evaluate_use_case,
        resume_text=raw_text,
        conversation_repo=app.state.conversation_repo
    )
    
    app.state.answer_use_case = ask_use_case
    app.state.evaluate_use_case = fit_evaluate_use_case
    app.state.resume_text = raw_text
    app.state.route_and_answer_use_case = route_and_answer_use_case
    await app.state.db_pool.fetchval("SELECT 1")

    logger.info("Database connection established")
    logger.info(
        "Application initialized successfully.",
        port=8000,
        env=os.environ.get("NODE_ENV", "development"),
    )
    yield
    await close_pool(app.state.db_pool)
app = FastAPI(title="Portfolio RAG API", version="0.1.0", lifespan=lifespan)
limiter = Limiter(key_func=get_remote_address, strategy="moving-window", default_limits=["5/minute"])
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS Middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check route
@app.get("/health")
@limiter.exempt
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
@limiter.limit("5/minute")
async def evaluate(payload: EvaluateFitRequest, request: Request) -> FitResponse:
    use_case = request.app.state.evaluate_use_case
    fit_evaluation = use_case.execute(request.app.state.resume_text, payload.job_description)

    return FitResponse(evaluation=fit_evaluation.text)

@app.post("/chat", response_model=AskResponse)
@limiter.limit("5/minute")
async def chat(payload: AskRequest, request: Request) -> AskResponse:
    use_case = request.app.state.route_and_answer_use_case
    answer = await use_case.execute(payload.session_id, payload.question)

    return AskResponse(
        answer=answer.text,
        source_chunks=[ChunkOut(id=chunk.id, text=chunk.text) for chunk in answer.source_chunks],
    )