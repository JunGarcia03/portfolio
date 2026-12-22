"""
Use case: evaluate whether a Job Description is a good fit for a Resume.
User sends a resume and a job description, the system will evaluate whether the resume is a good fit for the job description.
"""

from portfolio.rag.domain.entities import Evaluation
from portfolio.rag.domain.ports import FitEvaluator

class EvaluateFitUseCase:
    def __init__(
        self,
        evaluator: FitEvaluator,
    ):
        self._evaluator = evaluator

    def execute(self, resume: str, job_description: str) -> Evaluation:
        evaluation_text = self._evaluator.evaluate(resume, job_description)

        return Evaluation(
            text=evaluation_text,
        )