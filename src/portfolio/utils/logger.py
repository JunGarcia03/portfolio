import sys
from loguru import logger

# Remove default handler to prevent duplicate console logs
logger.remove()

# Configure custom stdout logger
logger.add(
    sys.stdout,
    format="{time:YYYY-MM-DD HH:mm:ss} [{level}] {message} {extra}",
    level="DEBUG",
    colorize=True,
)

# Usage examples:
# logger.info("Server started", port=3000)
# logger.error("Query failed", error=str(e))
# logger.debug("Query executed", duration="12ms")