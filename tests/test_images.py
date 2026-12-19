from evidence.image_processing import (
    validate_image,
    resize_image,
    extract_image_metadata,
    analyze_image
)


def test_valid_image():
    result = validate_image("evidence/sample.png")
    assert result["success"] is True


def test_resize_image():
    result = resize_image("evidence/sample.png")
    assert result["success"] is True


def test_extract_metadata():
    result = extract_image_metadata("evidence/sample.png")
    assert result["success"] is True
    assert result["metadata"]["format"] == "PNG"


def test_analyze_image():
    result = analyze_image("evidence/sample.png")
    assert result["success"] is True
    assert result["width"] > 0
    assert result["height"] > 0
    