"""
Route-and-answer use case: classifies the user's raw input, then dispatches
to whichever existing use case actually answers it.

AnswerQuestionUseCase and EvaluateFitUseCase are untouched — they're still
directly callable via /ask and /evaluate_fit for anyone who wants to skip
routing. This use case is just a third entry point that decides which of
the other two (or neither) should handle a given input.
"""
from dataclasses import replace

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

SESSION_CAPPED_MESSAGE = (
    "We've covered a lot of ground already, Would you like to continue this conversation with him directly? "
    f"let's talk directly: {settings.jun_email} or {settings.jun_linkedin}."
)
JD_CAP_MESSAGE = (
    "I've already run a couple of fit checks this session, for anything further, "
    f"feel free to reach out: {settings.jun_email} or {settings.jun_linkedin}."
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

        history = await self._conversation_repo.at_history(session_id)
        user_message_count = sum(1 for m in history if m.role == "user")
        current_exchange_number = user_message_count + 1

        if current_exchange_number >= settings.session_hard_stop:
            answer = Answer(text=SESSION_CAPPED_MESSAGE, show_contact=True)
            await self._conversation_repo.save_message(session_id, "user", text, "session_capped")
            await self._conversation_repo.save_message(session_id, "assistant", answer.text, "session_capped")
            return answer

        intent = self._classifier.classify(text)
        show_contact = intent == "job_description" or current_exchange_number >= settings.nudge_threshold

        

        if intent == "question":
            answer = self._answer_use_case.execute(text)
        elif intent == "job_description":
            jd_count = sum(1 for m in history if m.role == "assistant" and m.intent == "job_description")
            if jd_count >= settings.jd_eval_cap:
                answer = Answer(text=JD_CAP_MESSAGE, show_contact=True)
                await self._conversation_repo.save_message(session_id, "user", text, "job_description")
                await self._conversation_repo.save_message(session_id, "assistant", answer.text, "job_description")
                return answer
            evaluation = self._fit_use_case.execute(self._resume_text, text)
            answer = Answer(text=evaluation.text)
        else:
            answer = Answer(text=OFF_TOPIC_MESSAGE)

        answer = replace(answer, show_contact=show_contact)
        await self._conversation_repo.save_message(session_id, "user", text, intent)
        await self._conversation_repo.save_message(session_id, "assistant", answer.text, intent)
        return answer