from fastapi import FastAPI
from app import models
from app.database import engine
from app.routers import auth_router, users_router, projects_router, tasks_router, materials_router, expenses_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Construction App API", version="1.0.0")

from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost",
    "http://localhost:5173", # Vite default port
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(users_router)
app.include_router(projects_router)
app.include_router(tasks_router)
app.include_router(materials_router)
app.include_router(expenses_router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Construction App API"}
