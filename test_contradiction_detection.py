
from ai_engine.promise_extraction import extract_promises
from ai_engine.report_analysis import analyse_report
from ai_engine.contradiction_detection import detect_contradictions


# 1. Government promise
promise_text = """
The Government of Andhra Pradesh announced the Rural Water
Supply Project in Guntur district.

The project aims to provide clean drinking water connections
to 10,000 households by December 2027.

The Rural Development Department is responsible for the project.
"""


# 2. Official progress report
report_text = """
Government of Andhra Pradesh
Rural Water Supply Project – Guntur District

The project aims to provide water connections to 10,000 households.

So far, connections have been provided to 7,500 households.
The remaining 2,500 households are yet to receive connections.

The department reported 75% completion.
"""


# 3. Sample citizen-submitted evidence
citizen_evidence = [
    {
        "evidence_id": "CIT-001",
        "location": "Guntur district",
        "observation": (
            "Residents report that some households in their area "
            "still do not have drinking water connections."
        ),
        "verification_status": "Unverified citizen report"
    }
]


try:
    print("Extracting government promises...")
    promises = extract_promises(promise_text)

    print("Analysing official progress report...")
    report_analysis = analyse_report(report_text)

    print("Detecting possible contradictions...")
    result = detect_contradictions(
        promise_data=promises,
        report_data=report_analysis,
        citizen_evidence=citizen_evidence
    )

    print("\nCONTRADICTION DETECTION SUCCESSFUL!")
    print("-" * 45)
    print(result.model_dump_json(indent=4))

except Exception as error:
    print("\nCONTRADICTION DETECTION FAILED!")
    print("Error:", error)
