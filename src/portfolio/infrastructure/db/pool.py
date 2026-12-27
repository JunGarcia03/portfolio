import asyncpg
from portfolio.infrastructure.config.settings import settings

async def init_pool():
    return await asyncpg.create_pool(
        dsn=settings.database_url,
        min_size=2,
        max_size=10,
        command_timeout=30,
    )

async def close_pool(pool=None):
    if pool:
        await pool.close()