from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    amount = Column(Float)
    date = Column(Date)
    category = Column(String) # e.g., Labor, Permit, Equipment
    image_url = Column(String, nullable=True) # For receipt

    project_id = Column(Integer, ForeignKey("projects.id"))
    paid_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    project = relationship("app.models.project.Project", back_populates="expenses")
    paid_by = relationship("app.models.user.User")
