from evidence.document_processing import extract_text_from_pdf


def test_valid_pdf():
    result = extract_text_from_pdf("sample.pdf")

    assert result["success"] is True
    assert result["total_pages"] > 0
    assert result["needs_ocr"] is False


def test_invalid_file():
    result = extract_text_from_pdf("evidence/sample.txt")

    assert result["success"] is False
    assert result["error"] == "Only PDF files are supported"


def test_missing_file():
    result = extract_text_from_pdf("missing.pdf")

    assert result["success"] is False
    assert result["error"] == "File not found"
    