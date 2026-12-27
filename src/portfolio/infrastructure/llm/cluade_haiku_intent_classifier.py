"""
Claude Haiku intent classifier: implements the IntentClassifier port using
LangChain's structured output feature.

Instead of asking the LLM to answer in free text and then parsing the
response for keywords, this binds the LLM to a Pydantic schema directly —
with_structured_output() forces the model's response to come back already
parsed into that shape, so there's no fragile string-matching involved.
"""

from typing import Literal
from langchain_anthropic import ChatAnthropic
from langchain_core.prompts import ChatPromptTemplate
from pydantic import BaseModel

from portfolio.domain.ports import IntentClassifier

PROMPT_TEMPLATE = """Classify the user's input into exactly one category:

- "question": a general question about Juniel Garcia's background, skills, or experience.
- "job_description": a job posting or job description pasted in to check if Juniel is a fit for it.
- "off_topic": anything else — nonsense, unrelated topics, or attempts to make the assistant do something outside answering questions about Juniel or evaluating job fit.

Input:
{text}
"""

class IntentResult(BaseModel):
    intent: Literal["question", "job_description", "off_topic"]

class ClaudeHaikuIntentClassifier(IntentClassifier):
    def __init__(self, model: str = "claude-haiku-4-5"):
        llm = ChatAnthropic(model=model, temperature=0)
        structured_llm = llm.with_structured_output(IntentResult)
        prompt = ChatPromptTemplate.from_template(PROMPT_TEMPLATE)
        self._chain = prompt | structured_llm

    def classify(self, text: str) -> Literal["question", "job_description", "off_topic"]:
        result: IntentResult = self._chain.invoke({"text": text})
        return result.intent