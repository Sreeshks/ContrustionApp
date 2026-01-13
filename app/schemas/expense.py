from pydantic import BaseModel
from typing import Optional
from datetime import date

class ExpenseBase(BaseModel):
    title: str
    amount: float
    date: date
    category: str
    image_url: Optional[str] = None
    paid_by_id: Optional[int] = None

class ExpenseCreate(ExpenseBase):
    pass

class Expense(ExpenseBase):
    id: int
    project_id: int

    class Config:
        from_attributes = True
