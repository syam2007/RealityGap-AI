from pydantic import BaseModel, Field
from typing import Optional


class RealityGapScore(BaseModel):
    promised_target: float
    verified_delivery: Optional[float] = None
    official_reported_delivery: Optional[float] = None

    realitygap_score: Optional[float] = None
    status: str
    overdelivery: bool = False


def calculate_realitygap_score(
    promised_target: float,
    verified_delivery: Optional[float] = None,
    official_reported_delivery: Optional[float] = None
) -> RealityGapScore:

    if promised_target <= 0:
        raise ValueError("Promised target must be greater than zero.")

    if verified_delivery is not None and verified_delivery < 0:
        raise ValueError("Verified delivery cannot be negative.")

    if official_reported_delivery is not None and official_reported_delivery < 0:
        raise ValueError("Official reported delivery cannot be negative.")

    if verified_delivery is None:
        return RealityGapScore(
            promised_target=promised_target,
            verified_delivery=None,
            official_reported_delivery=official_reported_delivery,
            realitygap_score=None,
            status="Insufficient independent verification"
        )

    score = max(
        0,
        ((promised_target - verified_delivery) / promised_target) * 100
    )

    return RealityGapScore(
        promised_target=promised_target,
        verified_delivery=verified_delivery,
        official_reported_delivery=official_reported_delivery,
        realitygap_score=round(score, 2),
        status="Calculated using independently verified delivery",
        overdelivery=verified_delivery > promised_target
    )