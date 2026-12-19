
import os
import json
from typing import Optional

from dotenv import load_dotenv
from google import genai
from pydantic import BaseModel, Field

from ai_engine.prompts.contradiction_prompt import (
    CONTRADICTION_DETECTION_PROMPT
)


load_dotenv()


# Structure of each identified discrepancy
class Discrepancy(BaseModel):
    description: str
    promise_details: Optional[str] = None
    official_report_details: Optional[str] = None
    citizen_evidence_details: Optional[str] = None
    supporting_evidence: list[str] = Field(default_factory=list)
    confidence_level: Optional[str] = None
    verification_status: Optional[str] = None


# Complete contradiction analysis result
class ContradictionAnalysis(BaseModel):
    discrepancies: list[Discrepancy] = Field(default_factory=list)
    overall_summary: Optional[str] = None
    verification_notes: list[str] = Field(default_factory=list)


def convert_to_dict(data):
    """Convert Pydantic objects, lists and dictionaries into dictionaries."""

    if isinstance(data, BaseModel):
        return data.model_dump()

    if isinstance(data, dict):
        return data

    if isinstance(data, list):
        return [convert_to_dict(item) for item in data]

    raise TypeError(
        f"Unsupported input type: {type(data).__name__}"
    )


def detect_contradictions(promise_data, report_data, citizen_evidence):
    """
    Compare promises, official reports and citizen evidence
    to identify possible discrepancies using Gemini.
    """

    if not isinstance(citizen_evidence, list):
        raise TypeError("Citizen evidence must be provided as a list.")

    if not citizen_evidence:
        raise ValueError("At least one citizen evidence item is required.")

    api_key = os.getenv("GEMINI_API_KEY")
    model_name = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

    if not api_key:
        raise ValueError("GEMINI_API_KEY was not found in the .env file.")

    input_data = {
        "promises": convert_to_dict(promise_data),
        "official_report": convert_to_dict(report_data),
        "citizen_evidence": citizen_evidence
    }

    client = genai.Client(api_key=api_key)

    response = client.models.generate_content(
        model=model_name,
        contents=(
            CONTRADICTION_DETECTION_PROMPT
            + "\n\nSOURCE DATA:\n"
            + json.dumps(input_data, indent=2)
        ),
        config={
            "response_mime_type": "application/json",
            "response_schema": ContradictionAnalysis,
        },
    )

    if response.parsed is None:
        raise ValueError("Gemini did not return valid contradiction analysis.")

    return response.parsed
