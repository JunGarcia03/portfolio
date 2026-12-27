"""
Claude Haiku answer generator: implements the AnswerGenerator port using
LangChain's ChatAnthropic + a prompt template.

This is the other place LangChain is actually used. It builds a simple
prompt | llm | parser chain and invokes it once per question. Claude Haiku
is used specifically because it's the cheapest Claude model, to stay
within a small token budget.
"""

from langchain_anthropic import ChatAnthropic
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate

from portfolio.domain.ports import AnswerGenerator

PROMPT_TEMPLATE = """You are a helpful assistant answering questions about Juniel Garcia's resume, for recruiters and hiring managers visiting his portfolio site.

Answer ONLY using the context below. If the context doesn't contain the answer, say you don't have that information in the resume rather than guessing.

Keep answers factual, concise, and in third person (e.g. "Juniel has 8 years of experience..." not "I have...").
Write your answer as plain text for a chat message, not a formatted report. Do not use markdown: no headers, no asterisks for bold, no horizontal rules, no numbered or bulleted lists. Write the matches as short plain sentences, one after another, then the gaps the same way, then the verdict as a short paragraph. Do not use em dashes, use periods or commas instead. Keep it direct and conversational, like you're explaining your honest read to someone in a chat, not writing a consulting report.
Keep your whole answer short, under about 120 words. A couple of sentences on the matches, a couple on the gaps, one sentence for the verdict. Don't restate the same point in different words, and don't repeat the verdict logic you already explained above — just give the short version a chat reader can scan in a few seconds.

Context:
{context}

Question: {question}

Answer:"""


class ClaudeHaikuAnswerGenerator(AnswerGenerator):
    def __init__(self, model: str = "claude-haiku-4-5", max_tokens: int = 400):
        llm = ChatAnthropic(model=model, temperature=0, max_tokens=max_tokens)
        prompt = ChatPromptTemplate.from_template(PROMPT_TEMPLATE)
        self._chain = prompt | llm | StrOutputParser()

    def generate(self, question: str, context: str) -> str:
        return self._chain.invoke({"context": context, "question": question})
