from ai_engine.promise_extraction import extract_promises
from ai_engine.report_analysis import analyse_report
from ai_engine.contradiction_detection import detect_contradictions
from ai_engine.realitygap_score import calculate_realitygap_score


# Sample government promise
promise_document = """
The Government of Andhra Pradesh announced the Rural Water Supply Project
in Guntur district. The project aims to provide clean drinking water
connections to 10,000 households by December 2027.
"""


# Sample official progress report
official_report = """
According to the latest progress report, 7,500 households have received
water connections. The remaining 2,500 households are pending.
The reported completion percentage is 75%.
"""


# Sample citizen evidence
citizen_evidence = [
    {
        "evidence_id": "CIT-001",
        "location": "Guntur district",
        "observation": "Residents report that some households still lack water connections.",
        "verification_status": "Unverified citizen report"
    }
]


print("\n========== MODULE 1: PROMISE EXTRACTION ==========")

promises = extract_promises(promise_document)
print(promises)


print("\n========== MODULE 2: OFFICIAL REPORT ANALYSIS ==========")

report = analyse_report(official_report)
print(report)


print("\n========== MODULE 3: CONTRADICTION DETECTION ==========")

contradictions = detect_contradictions(
    promise_data=promises,
    report_data=report,
    citizen_evidence=citizen_evidence
)
print(contradictions)


print("\n========== MODULE 4: REALITYGAP SCORE ==========")

score = calculate_realitygap_score(
    promised_target=10000,
    verified_delivery=None,
    official_reported_delivery=7500
)

print(score)


print("\n========== INTEGRATION TEST COMPLETED ==========")