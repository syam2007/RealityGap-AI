from evidence.evidence_classification import (
    classify_evidence,
    classify_multiple_evidence,
    get_category_summary,
    get_most_common_category,
    validate_category
)


def test_classify_evidence():
    result = classify_evidence("Road construction is incomplete")

    assert result["success"] is True
    assert result["category"] == "infrastructure_incomplete"


def test_classify_multiple_evidence():
    descriptions = [
        "Road construction is incomplete",
        "Water service unavailable"
    ]

    result = classify_multiple_evidence(descriptions)

    assert result["success"] is True
    assert result["total_submissions"] == 2
    assert len(result["results"]) == 2


def test_category_summary():
    descriptions = [
        "Road construction is incomplete",
        "Water service unavailable",
        "Road is damaged"
    ]

    result = get_category_summary(descriptions)

    assert result["success"] is True
    assert result["category_summary"]["infrastructure_incomplete"] == 2
    assert result["category_summary"]["service_unavailable"] == 1


def test_most_common_category():
    descriptions = [
        "Road construction is incomplete",
        "Road is damaged",
        "Water service unavailable"
    ]

    result = get_most_common_category(descriptions)

    assert result["success"] is True
    assert result["most_common_category"] == "infrastructure_incomplete"


def test_validate_category():
    result = validate_category("infrastructure_incomplete")

    assert result["success"] is True
    assert result["category"] == "infrastructure_incomplete"
    