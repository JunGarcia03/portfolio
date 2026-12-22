# Juniel Garcia — Portfolio

Personal portfolio site with a RAG-based chatbot that answers questions
about my resume and projects, built to demonstrate I can build an AI
assistant, not just use one.

## Structure

- `src/portfolio/` — Python backend (Clean Architecture RAG pipeline).
  See its own README for architecture details and setup.
- `frontend/` — Next.js portfolio site, including the chatbot UI.
  See its own README for details.

## Status

- Backend: ingestion, retrieval, answer generation, and JD fit
  evaluation all working end-to-end, both via CLI and as a FastAPI
  service (`/health`, `/ask`, `/evaluate_fit`), with rate limiting in
  place.
- Frontend: template scaffolded (customized, recolored), chat widget
  UI not yet built, not yet wired to the backend API.
- Portfolio content (case studies, bio) not yet written.
- Not deployed yet.

Not production-ready. Don't treat anything here as a finished
deliverable until the frontend is wired up, content is written, and
it's been tested end to end as a real visitor would use it.