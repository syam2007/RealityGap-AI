from evidence.location_processing import (
    validate_coordinates,
    calculate_distance,
    is_near_project,
    group_evidence_by_project,
    validate_project_location
)


def test_validate_coordinates():
    result = validate_coordinates(16.5062, 80.6480)
    assert result["success"] is True


def test_calculate_distance():
    result = calculate_distance(
        16.5062, 80.6480,
        16.5000, 80.6400
    )
    assert result["success"] is True
    assert result["distance_km"] >= 0


def test_is_near_project():
    result = is_near_project(
        16.5062, 80.6480,
        16.5000, 80.6400
    )
    assert result["success"] is True
    assert result["is_near"] is True


def test_group_evidence_by_project():
    evidence = [
        {"project_id": "RG-001", "description": "Road incomplete"},
        {"project_id": "RG-002", "description": "Water unavailable"},
        {"project_id": "RG-001", "description": "Road damaged"}
    ]

    result = group_evidence_by_project(evidence)

    assert result["success"] is True
    assert "RG-001" in result["grouped_evidence"]
    assert len(result["grouped_evidence"]["RG-001"]) == 2


def test_validate_project_location():
    result = validate_project_location(
        "RG-001",
        "Road Construction",
        16.5062,
        80.6480
    )

    assert result["success"] is True
    