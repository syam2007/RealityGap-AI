from backend.api.ai_routes import router as ai_router
from fastapi import FastAPI
from backend.database.connection import check_database_connection
from backend.database.models import ProjectModel
from backend.database.collections import projects
from fastapi import HTTPException
from datetime import datetime
from bson import ObjectId
# Create FastAPI application
app = FastAPI(
    title="RealityGap AI",
    description="AI-Powered Public Accountability and Promise Verification System",
    version="1.0.0"
)
app = FastAPI(
    title="RealityGap AI",
    description="AI-Powered Public Accountability and Promise Verification System",
    version="1.0.0"
)

# Register AI Engine routes
app.include_router(ai_router)

# Home API
@app.get("/")
def home():
    return {
        "project": "RealityGap AI",
        "message": "Welcome to RealityGap AI Backend!",
        "status": "Running Successfully"
    }


# Backend Health Check
@app.get("/health")
def health_check():
    return {
        "status": "Healthy",
        "application": "RealityGap AI"
    }


# Database Health Check
@app.get("/db-health")
def database_health():
    try:
        if check_database_connection():
            return {
                "database": "Connected",
                "status": "Healthy"
            }
    except Exception:
        pass

    return {
        "database": "Disconnected",
        "status": "Unhealthy"
    }
# Add Government Project
@app.post("/projects")
def add_project(project: ProjectModel):

    project_data = project.model_dump()

    project_data["created_at"] = datetime.utcnow()

    result = projects.insert_one(project_data)

    return {
        "message": "Project added successfully!",
        "project_id": str(result.inserted_id),
        "project_name": project.project_name
    }
# Get All Government Projects
@app.get("/projects")
def get_all_projects():

    all_projects = []

    for project in projects.find():
        project["_id"] = str(project["_id"])
        all_projects.append(project)

    return {
        "total_projects": len(all_projects),
        "projects": all_projects
    }
# Get a Specific Government Project
@app.get("/projects/{project_id}")
def get_project_by_id(project_id: str):

    # Validate MongoDB ID
    if not ObjectId.is_valid(project_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid Project ID"
        )

    # Find project in MongoDB
    project = projects.find_one({
        "_id": ObjectId(project_id)
    })

    # Check whether project exists
    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    # Convert MongoDB ID into string
    project["_id"] = str(project["_id"])

    return project
# Update Government Project
@app.put("/projects/{project_id}")
def update_project(project_id: str, project: ProjectModel):

    if not ObjectId.is_valid(project_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid Project ID"
        )

    updated_data = project.model_dump()
    updated_data["updated_at"] = datetime.utcnow()

    result = projects.update_one(
        {"_id": ObjectId(project_id)},
        {"$set": updated_data}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    return {
        "message": "Project updated successfully!",
        "project_id": project_id
    }
@app.delete("/projects/{project_id}")
def delete_project(project_id: str):
    if not ObjectId.is_valid(project_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid Project ID"
        )

    result = projects.delete_one(
        {"_id": ObjectId(project_id)}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    return {
        "message": "Project deleted successfully!",
        "project_id": project_id
    }
