
from ai_engine.report_analysis import analyse_report

sample_report = """
Government of Andhra Pradesh
Rural Water Supply Project – Guntur District

According to the latest progress report, the project aims
to provide drinking water connections to 10,000 households.

So far, connections have been provided to 7,500 households.
The remaining 2,500 households are yet to receive connections.

The Rural Development Department reported that the project
has achieved 75% completion.

The remaining work is expected to be completed by December 2027.
"""

try:
    result = analyse_report(sample_report)

    print("\nREPORT ANALYSIS SUCCESSFUL!")
    print("-" * 40)
    print(result.model_dump_json(indent=4))

except Exception as error:
    print("\nREPORT ANALYSIS FAILED!")
    print("Error:", error)
