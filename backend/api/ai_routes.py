
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict, Any

from ai_engine.promise_extraction import extract_promises
from ai_engine.report_analysis import analyse_report
from ai_engine.contradiction_detection import detect_contradictions
from ai_engine.realitygap_score import calculate_realitygap_score


router = APIRouter(prefix="/ai", tags=["AI Engine"])


# Request models

class DocumentRequest(BaseModel):
    document_text: str


class ReportRequest(BaseModel):
    report_text: str


class ContradictionRequest(BaseModel):
    promise_data: Dict[str, Any]
    report_data: Dict[str, Any]
    citizen_evidence: List[Dict[str, Any]]


class ScoreRequest(BaseModel):
    promised_target: float
    verified_delivery: Optional[float] = None
    official_reported_delivery: Optional[float] = None


# 1. Promise Extraction

@router.post("/extract-promises")
def extract_promises_api(request: DocumentRequest):
    try:
        result = extract_promises(request.document_text)
        return {"success": True, "data": result}

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Promise extraction failed. Check the input and AI configuration."
        )


# 2. Official Report Analysis

@router.post("/analyse-report")
def analyse_report_api(request: ReportRequest):
    try:
        result = analyse_report(request.report_text)
        return {"success": True, "data": result}

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Report analysis failed. Check the input and AI configuration."
        )


# 3. Contradiction Detection

@router.post("/detect-contradictions")

@router.post("/detect-contradictions")
def detect_contradictions_api(request: ContradictionRequest):
    try:
        result = detect_contradictions(
            request.promise_data,
            request.report_data,
            request.citizen_evidence
        )
        return {"success": True, "data": result}

    except (ValueError, TypeError) as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        print("CONTRADICTION ERROR:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )



# 4. RealityGap Score

@router.post("/realitygap-score")
def realitygap_score_api(request: ScoreRequest):
    try:
        result = calculate_realitygap_score(
            request.promised_target,
            request.verified_delivery,
            request.official_reported_delivery
        )
        return {"success": True, "data": result}

    except (ValueError, TypeError) as error:
        raise HTTPException(status_code=400, detail=str(error))
