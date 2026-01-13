from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import models, schemas
from app.dependencies import get_db, get_current_active_user

router = APIRouter(
    prefix="/tasks", # or /projects/{id}/tasks, but keeping flat is often easier with filtering
    tags=["tasks"],
)

# Nested router approach is also fine, I will mix:
# GET /projects/{id}/tasks -> done in projects or keep here with a filter?
# I'll add /projects/{id}/tasks here for clarity or just allow generic /tasks with project_id filter.
# Let's do generic /tasks with filter, and specialized endpoint for creation.

@router.post("/", response_model=schemas.Task)
def create_task(task: schemas.TaskCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    # Verify project belongs to user
    project = db.query(models.Project).filter(models.Project.id == task.project_id, models.Project.owner_id == current_user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    db_task = models.Task(**task.dict())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@router.get("/project/{project_id}", response_model=List[schemas.Task])
def read_tasks(project_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
     # Verify project belongs to user
    project = db.query(models.Project).filter(models.Project.id == project_id, models.Project.owner_id == current_user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    tasks = db.query(models.Task).filter(models.Task.project_id == project_id).all()
    return tasks

@router.put("/{task_id}", response_model=schemas.Task)
def update_task(task_id: int, task: schemas.TaskUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    db_task = db.query(models.Task).join(models.Project).filter(models.Task.id == task_id, models.Project.owner_id == current_user.id).first()
    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    
    update_data = task.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_task, key, value)
    
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task
