from evidence.evidence_validation import (
    validate_file,
    validate_project_id,
    validate_description,
    validate_submission,
    validate_evidence_status
)


def test_valid_file():
    result = validate_file("sample.pdf")
    assert result["success"] is True


def test_invalid_project_id():
    result = validate_project_id("")
    assert result["success"] is False


def test_valid_description():
    result = validate_description("Road construction is incomplete")
    assert result["success"] is True


def test_valid_submission():
    result = validate_submission(
        "sample.pdf",
        "RG-001",
        "Road construction is incomplete"
    )
    assert result["success"] is True


def test_valid_evidence_status():
    result = validate_evidence_status("submitted")
    assert result["success"] is True
    