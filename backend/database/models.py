from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class ProjectModel(BaseModel):

    project_name: str = Field(..., min_length=3)

    department: str

    location: str

    description: str

    estimated_budget: Optional[float] = None

    start_date: Optional[datetime] = None

    expected_completion_date: Optional[datetime] = None

    status: str = "Pending"