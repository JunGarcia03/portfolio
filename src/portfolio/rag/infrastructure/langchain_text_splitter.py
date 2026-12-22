"""
Text splitter: implements the TextSplitter port using LangChain's
RecursiveCharacterTextSplitter.

This is one of two places LangChain is actually used (the other is the
Claude answer generator). Both are infrastructure details the application
layer never sees directly.
"""

from langchain_text_splitters import RecursiveCharacterTextSplitter

from portfolio.rag.domain.ports import TextSplitter


class LangchainTextSplitter(TextSplitter):
    def __init__(self, chunk_size: int = 500, chunk_overlap: int = 80):
        self._splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            separators=["\n\n", "\n", ". ", " ", ""],
        )

    def split(self, text: str) -> list[str]:
        return self._splitter.split_text(text)
