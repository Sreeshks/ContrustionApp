from pydantic import BaseModel
from typing import Optional

class MaterialBase(BaseModel):
    name: str
    quantity: float
    unit: str
    cost_per_unit: float

class MaterialCreate(MaterialBase):
    pass

class Material(MaterialBase):
    id: int
    project_id: int
    total_cost: float

    class Config:
        from_attributes = True
