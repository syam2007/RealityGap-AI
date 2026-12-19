# Function 1: Validate geographic coordinates
def validate_coordinates(latitude, longitude):

    if not isinstance(latitude, (int, float)):
        return {
            "success": False,
            "error": "Latitude must be a number"
        }

    if not isinstance(longitude, (int, float)):
        return {
            "success": False,
            "error": "Longitude must be a number"
        }

    if not -90 <= latitude <= 90:
        return {
            "success": False,
            "error": "Invalid latitude"
        }

    if not -180 <= longitude <= 180:
        return {
            "success": False,
            "error": "Invalid longitude"
        }

    return {
        "success": True,
        "latitude": latitude,
        "longitude": longitude,
        "message": "Coordinates are valid"
    }
import math

# Function 2: Calculate distance between two locations
def calculate_distance(lat1, lon1, lat2, lon2):

    # Validate both coordinates
    first_location = validate_coordinates(lat1, lon1)
    second_location = validate_coordinates(lat2, lon2)

    if not first_location["success"]:
        return first_location

    if not second_location["success"]:
        return second_location

    # Convert degrees into radians
    lat1 = math.radians(lat1)
    lon1 = math.radians(lon1)
    lat2 = math.radians(lat2)
    lon2 = math.radians(lon2)

    # Haversine formula
    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(lat1) * math.cos(lat2)
        * math.sin(dlon / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    # Earth's radius in kilometres
    earth_radius = 6371

    distance = earth_radius * c

    return {
        "success": True,
        "distance_km": round(distance, 2),
        "message": "Distance calculated successfully"
    }
# Function 3: Check whether evidence is near a project
def is_near_project(
    project_latitude,
    project_longitude,
    evidence_latitude,
    evidence_longitude,
    max_distance_km=5
):

    # Calculate distance
    result = calculate_distance(
        project_latitude,
        project_longitude,
        evidence_latitude,
        evidence_longitude
    )

    if not result["success"]:
        return result

    distance = result["distance_km"]

    return {
        "success": True,
        "distance_km": distance,
        "is_near": distance <= max_distance_km,
        "message": (
            "Evidence location is near the project"
            if distance <= max_distance_km
            else "Evidence location is far from the project"
        )
    }
# Function 4: Group evidence by project location
def group_evidence_by_project(evidence_list):

    if not isinstance(evidence_list, list):
        return {
            "success": False,
            "error": "Input must be a list"
        }

    grouped_evidence = {}

    for evidence in evidence_list:

        if not isinstance(evidence, dict):
            continue

        project_id = evidence.get("project_id")

        if not project_id:
            continue

        if project_id not in grouped_evidence:
            grouped_evidence[project_id] = []

        grouped_evidence[project_id].append(evidence)

    return {
        "success": True,
        "total_projects": len(grouped_evidence),
        "grouped_evidence": grouped_evidence
    }
# Function 5: Validate project location
def validate_project_location(project_id, project_name, latitude, longitude):

    if not isinstance(project_id, str) or not project_id.strip():
        return {
            "success": False,
            "error": "Valid project ID is required"
        }

    if not isinstance(project_name, str) or not project_name.strip():
        return {
            "success": False,
            "error": "Valid project name is required"
        }

    coordinates = validate_coordinates(latitude, longitude)

    if not coordinates["success"]:
        return coordinates

    return {
        "success": True,
        "project_id": project_id.strip(),
        "project_name": project_name.strip(),
        "latitude": latitude,
        "longitude": longitude,
        "message": "Project location is valid"
    }
