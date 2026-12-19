
import os
from typing import Optional

from dotenv import load_dotenv
from google import genai
from pydantic import BaseModel

from ai_engine.prompts.verification_prompt import VERIFICATION_PROMPT


load_dotenv()


# Structure of the official report analysis
class ReportAnalysis(BaseModel):
    organization_name: Optional[str] = None
    project_name: Optional[str] = None
    reported_achievements: list[str] = []
    completed_targets: list[str] = []
    pending_targets: list[str] = []
    completion_percentage: Optional[float] = None
    project_status: Optional[str] = None
    supporting_statements: list[str] = []


def analyse_report(report_text: str):
    """
    Analyse an official project progress report using Gemini.
    """

    if not report_text or not report_text.strip():
        raise ValueError("Report text cannot be empty.")

    api_key = os.getenv("GEMINI_API_KEY")
    model_name = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

    if not api_key:
        raise ValueError("GEMINI_API_KEY was not found in the .env file.")

    client = genai.Client(api_key=api_key)

    response = client.models.generate_content(
        model=model_name,
        contents=(
            VERIFICATION_PROMPT
            + "\n\nOFFICIAL PROGRESS REPORT:\n"
            + report_text
        ),
        config={
            "response_mime_type": "application/json",
            "response_schema": ReportAnalysis,
        },
    )

    if response.parsed is None:
        raise ValueError("Gemini did not return valid report analysis.")

    return response.parsed
