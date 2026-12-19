from pathlib import Path

# Allowed evidence file formats
ALLOWED_FILE_TYPES = [".pdf", ".jpg", ".jpeg", ".png"]

# Maximum file size: 10 MB
MAX_FILE_SIZE = 10 * 1024 * 1024

# Allowed evidence statuses
EVIDENCE_STATUSES = ["submitted", "reviewed", "verified"]


# Function 1: Validate uploaded evidence file
def validate_file(file_path):
    path = Path(file_path)

    if not path.is_file():
        return {"success": False, "error": "File not found"}

    try:
        if path.suffix.lower() not in ALLOWED_FILE_TYPES:
            return {"success": False, "error": "Unsupported file format"}

        file_size = path.stat().st_size

        if file_size > MAX_FILE_SIZE:
            return {"success": False, "error": "File size exceeds 10 MB"}

        return {
            "success": True,
            "file_name": path.name,
            "file_type": path.suffix.lower(),
            "file_size": file_size,
            "message": "Evidence file is valid"
        }

    except OSError as error:
        return {"success": False, "error": str(error)}


# Function 2: Validate project ID
def validate_project_id(project_id):
    if project_id is None:
        return {"success": False, "error": "Project ID is required"}

    if not isinstance(project_id, str):
        return {"success": False, "error": "Project ID must be a string"}

    project_id = project_id.strip()

    if not project_id:
        return {"success": False, "error": "Project ID cannot be empty"}

    return {
        "success": True,
        "project_id": project_id,
        "message": "Project ID is valid"
    }


# Function 3: Validate evidence description
def validate_description(description):
    if description is None:
        return {"success": False, "error": "Evidence description is required"}

    if not isinstance(description, str):
        return {"success": False, "error": "Description must be text"}

    description = description.strip()

    if len(description) < 10:
        return {
            "success": False,
            "error": "Description must contain at least 10 characters"
        }

    return {
        "success": True,
        "description": description,
        "message": "Evidence description is valid"
    }


# Function 4: Validate complete evidence submission
def validate_submission(file_path, project_id, description):
    file_result = validate_file(file_path)

    if not file_result["success"]:
        return file_result

    project_result = validate_project_id(project_id)

    if not project_result["success"]:
        return project_result

    description_result = validate_description(description)

    if not description_result["success"]:
        return description_result

    return {
        "success": True,
        "file": file_result,
        "project_id": project_result["project_id"],
        "description": description_result["description"],
        "message": "Evidence submission is valid"
    }


# Function 5: Validate evidence status
def validate_evidence_status(status):
    if status is None:
        return {"success": False, "error": "Evidence status is required"}

    if not isinstance(status, str):
        return {"success": False, "error": "Status must be a string"}

    status = status.strip().lower()

    if status not in EVIDENCE_STATUSES:
        return {"success": False, "error": "Invalid evidence status"}

    return {
        "success": True,
        "status": status,
        "message": "Evidence status is valid"
    }
