from pydantic import BaseModel
from typing import Optional, List
from datetime import date
from .task import Task

class ProjectBase(BaseModel):
    title: str
    description: Optional[str] = None
    client_name: str
    location: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    status: str = "planning"
    budget: float = 0.0

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    client_name: Optional[str] = None
    location: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    status: Optional[str] = None
    budget: Optional[float] = None

class Project(ProjectBase):
    id: int
    owner_id: int
    # tasks: List[Task] = [] 

    class Config:
        from_attributes = True
