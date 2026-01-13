from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Material(Base):
    __tablename__ = "materials"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    quantity = Column(Float)
    unit = Column(String) # e.g., kg, pieces, meters
    cost_per_unit = Column(Float)
    total_cost = Column(Float) # Can be calculated, but storing for history

    project_id = Column(Integer, ForeignKey("projects.id"))

    project = relationship("app.models.project.Project", back_populates="materials")
