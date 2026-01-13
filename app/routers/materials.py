from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import models, schemas
from app.dependencies import get_db, get_current_active_user

router = APIRouter(
    prefix="/materials",
    tags=["materials"],
)

@router.post("/", response_model=schemas.Material)
def create_material(material: schemas.MaterialCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    project = db.query(models.Project).filter(models.Project.id == material.project_id, models.Project.owner_id == current_user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    total_cost = material.quantity * material.cost_per_unit
    db_material = models.Material(**material.dict(), total_cost=total_cost)
    db.add(db_material)
    db.commit()
    db.refresh(db_material)
    return db_material

@router.get("/project/{project_id}", response_model=List[schemas.Material])
def read_materials(project_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    project = db.query(models.Project).filter(models.Project.id == project_id, models.Project.owner_id == current_user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    materials = db.query(models.Material).filter(models.Material.project_id == project_id).all()
    return materials
