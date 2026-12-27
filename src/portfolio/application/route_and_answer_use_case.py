"""
Route-and-answer use case: classifies the user's raw input, then dispatches
to whichever existing use case actually answers it.

AnswerQuestionUseCase and EvaluateFitUseCase are untouched — they're still
directly callable via /ask and /evaluate_fit for anyone who wants to skip
routing. This use case is just a third entry point that decides which of
the other two (or neither) should handle a given input.
"""

from portfolio.application.answer_question import AnswerQuestionUseCase
from portfolio.application.evaluate_fit import EvaluateFitUseCase
from portfolio.domain.entities import Answer
from portfolio.domain.ports import ConversationRepository, IntentClassifier
from portfolio.infrastructure.config.settings import settings

LIMIT_REACHED_MESSAGE = (
    "I've hit my limit of questions for today — feel free to reach out to Juniel directly in the meantime."
)

OFF_TOPIC_MESSAGE = (
    "I can only answer questions about Juniel's background and experience, "
    "or evaluate a job description to see if he's a fit. Could you rephrase?"
)


class RouteAndAnswerUseCase:
    def __init__(
        self,
        classifier: IntentClassifier,
        answer_use_case: AnswerQuestionUseCase,
        fit_use_case: EvaluateFitUseCase,
        resume_text: str,
        conversation_repo: ConversationRepository,
    ):
        self._classifier = classifier
        self._answer_use_case = answer_use_case
        self._fit_use_case = fit_use_case
        self._resume_text = resume_text
        self._conversation_repo = conversation_repo

    async def execute(self, session_id: str, text: str) -> Answer:
        await self._conversation_repo.ensure_session(session_id)

        if await self._conversation_repo.count_messages(session_id) >= settings.daily_message_limit:
            answer = Answer(text=LIMIT_REACHED_MESSAGE)
            await self._conversation_repo.save_message(session_id, "assistant", answer.text, "limit_reached")
            await self._conversation_repo.save_message(session_id, "user", text, "limit_reached")
            return answer

        intent = self._classifier.classify(text)
        await self._conversation_repo.save_message(session_id, "user", text, intent)

        if intent == "question":
            answer = self._answer_use_case.execute(text)
        elif intent == "job_description":
            evaluation = self._fit_use_case.execute(self._resume_text, text)
            answer = Answer(text=evaluation.text)
        else:
            answer = Answer(text=OFF_TOPIC_MESSAGE)

        await self._conversation_repo.save_message(session_id, "assistant", answer.text, intent)
        return answer