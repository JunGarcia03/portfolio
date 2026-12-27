import asyncpg

from portfolio.domain.entities import StoredMessage
from portfolio.domain.ports import ConversationRepository


class PostgresConversationRepository(ConversationRepository):
    def __init__(self, pool: asyncpg.Pool):
        self._pool = pool

    async def ensure_session(self, session_id: str) -> None:
        await self._pool.execute(
            "INSERT INTO sessions (id) VALUES ($1) ON CONFLICT (id) DO NOTHING",
            session_id,
        )

    async def save_message(self, session_id: str, role: str, content: str, intent: str | None) -> None:
        await self._pool.execute(
            "INSERT INTO messages (session_id, role, content, intent) VALUES ($1, $2, $3, $4)",
            session_id, role, content, intent,
        )

    async def get_history(self, session_id: str) -> list[StoredMessage]:
        rows = await self._pool.fetch(
            "SELECT role, content, intent, created_at FROM messages WHERE session_id = $1 ORDER BY created_at ASC",
            session_id,
        )
        return [
            StoredMessage(role=row["role"], content=row["content"], intent=row["intent"], created_at=row["created_at"])
            for row in rows
        ]

    async def save_company_name(self, session_id: str, company_name: str) -> None:
        await self._pool.execute(
            "UPDATE sessions SET company_name = $1 WHERE id = $2",
            company_name, session_id,
        )

    async def count_messages_today(self) -> int:
        result = await self._pool.fetchval(
            "SELECT COUNT(*) FROM messages WHERE role = 'assistant' AND created_at > CURRENT_DATE"
        )
        return result