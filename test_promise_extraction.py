
from ai_engine.promise_extraction import extract_promises

# Sample government announcement
sample_document = """
The Government of Andhra Pradesh announced the Rural Water Supply Project
in Guntur district.

The project aims to provide clean drinking water connections
to 10,000 households by December 2027.

The Rural Development Department is responsible for implementing
this project.
"""

try:
    promises = extract_promises(sample_document)

    print("\nPROMISE EXTRACTION SUCCESSFUL!")
    print("-" * 40)

    for index, promise in enumerate(promises, start=1):
        print(f"\nPromise {index}:")
        print(promise.model_dump_json(indent=4))

except Exception as error:
    print("\nPROMISE EXTRACTION FAILED!")
    print("Error:", error)
