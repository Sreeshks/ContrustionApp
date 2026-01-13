from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.database import Base
import enum

class ProjectStatus(str, enum.Enum):
    PLANNING = "planning"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    ON_HOLD = "on_hold"

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    client_name = Column(String)
    location = Column(String, nullable=True)
    start_date = Column(Date, nullable=True)
    end_date = Column(Date, nullable=True)
    status = Column(String, default=ProjectStatus.PLANNING)
    budget = Column(Float, default=0.0)
    
    owner_id = Column(Integer, ForeignKey("users.id"))
    
    # Relationships
    owner = relationship("app.models.user.User") # Backref not strictly needed here unless we want user.projects
    tasks = relationship("app.models.task.Task", back_populates="project", cascade="all, delete-orphan")
    materials = relationship("app.models.material.Material", back_populates="project", cascade="all, delete-orphan")
    expenses = relationship("app.models.expense.Expense", back_populates="project", cascade="all, delete-orphan")
