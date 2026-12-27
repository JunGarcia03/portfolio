FROM python:3.14-slim
WORKDIR /app

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /usr/local/bin/

COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-install-project

RUN uv run --no-sync python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('all-MiniLM-L6-v2')"

COPY src/ ./src/
COPY main.py ./
COPY README.md ./
RUN uv sync --frozen

EXPOSE 8000
CMD ["sh", "-c", "uv run python -m portfolio.interfaces.cli ingest && uv run python main.py"]