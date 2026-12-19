
import os
from typing import Optional

from dotenv import load_dotenv
from google import genai
from pydantic import BaseModel

from ai_engine.prompts.promise_prompt import PROMISE_EXTRACTION_PROMPT


# Load environment variables
load_dotenv()

# Define the structure of an extracted promise
class Promise(BaseModel):
    organization_name: Optional[str] = None
    project_name: Optional[str] = None
    promised_outcome: Optional[str] = None
    target_quantity: Optional[str] = None
    deadline: Optional[str] = None
    location: Optional[str] = None
    responsible_department: Optional[str] = None
    category: Optional[str] = None


def extract_promises(document_text: str):
    """
    Extract structured promises from a government document
    using the Gemini API.
    """

    if not document_text or not document_text.strip():
        raise ValueError("Document text cannot be empty.")

    api_key = os.getenv("GEMINI_API_KEY")
    model_name = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

    if not api_key:
        raise ValueError("GEMINI_API_KEY was not found in the .env file.")

    client = genai.Client(api_key=api_key)

    response = client.models.generate_content(
        model=model_name,
        contents=(
            PROMISE_EXTRACTION_PROMPT
            + "\n\nDOCUMENT TEXT:\n"
            + document_text
        ),
        config={
            "response_mime_type": "application/json",
            "response_schema": list[Promise],
        },
    )

    if response.parsed is None:
        raise ValueError("Gemini did not return valid structured promise data.")

    return response.parsed
