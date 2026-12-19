# Evidence classification categories

EVIDENCE_CATEGORIES = [
    "infrastructure_incomplete",
    "service_unavailable",
    "project_delayed",
    "quality_issues",
    "work_completed",
    "general_feedback"
]
# Function 1: Classify evidence
def classify_evidence(description):

    if not isinstance(description, str) or not description.strip():
        return {
            "success": False,
            "error": "Valid evidence description is required"
        }

    text = description.lower()

    if any(word in text for word in ["road", "building", "bridge", "construction incomplete"]):
        category = "infrastructure_incomplete"

    elif any(word in text for word in ["water", "electricity", "hospital", "service unavailable"]):
        category = "service_unavailable"

    elif any(word in text for word in ["delay", "delayed", "deadline", "late"]):
        category = "project_delayed"

    elif any(word in text for word in ["poor quality", "damaged", "crack", "defective"]):
        category = "quality_issues"

    elif any(word in text for word in ["completed", "finished", "fully constructed"]):
        category = "work_completed"

    else:
        category = "general_feedback"

    return {
        "success": True,
        "category": category,
        "message": "Evidence classified successfully"
    }
# Function 2: Classify multiple evidence submissions
def classify_multiple_evidence(descriptions):

    if not isinstance(descriptions, list):
        return {
            "success": False,
            "error": "Input must be a list"
        }

    results = []

    for description in descriptions:
        result = classify_evidence(description)
        results.append(result)

    return {
        "success": True,
        "total_submissions": len(results),
        "results": results
    }
# Function 3: Generate evidence category summary
def get_category_summary(descriptions):

    if not isinstance(descriptions, list):
        return {
            "success": False,
            "error": "Input must be a list"
        }

    summary = {}

    for description in descriptions:

        result = classify_evidence(description)

        if result["success"]:
            category = result["category"]

            if category not in summary:
                summary[category] = 0

            summary[category] += 1

    return {
        "success": True,
        "total_classified": sum(summary.values()),
        "category_summary": summary
    }
# Function 4: Find the most common evidence category
def get_most_common_category(descriptions):

    result = get_category_summary(descriptions)

    if not result["success"]:
        return result

    summary = result["category_summary"]

    if not summary:
        return {
            "success": True,
            "most_common_category": None,
            "message": "No valid evidence found"
        }

    category = max(summary, key=summary.get)

    return {
        "success": True,
        "most_common_category": category,
        "count": summary[category]
    }
# Function 5: Validate evidence category
def validate_category(category):

    if not isinstance(category, str):
        return {
            "success": False,
            "error": "Category must be a string"
        }

    category = category.strip().lower()

    if category not in EVIDENCE_CATEGORIES:
        return {
            "success": False,
            "error": "Invalid evidence category"
        }

    return {
        "success": True,
        "category": category,
        "message": "Evidence category is valid"
    }
