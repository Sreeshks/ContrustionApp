from sqlalchemy import Column, Integer, String, Boolean, Enum
from app.database import Base
import enum

class UserRole(str, enum.Enum):
    ADMIN = "admin" # The Contractor
    WORKER = "worker"
    CLIENT = "client"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    company_name = Column(String, nullable=True)
    phone_number = Column(String, nullable=True)
    role = Column(String, default=UserRole.ADMIN)
    is_active = Column(Boolean, default=True)
