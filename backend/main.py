from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import models
import schemas
import crud
from database import engine, get_db

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Idea Manager API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Idea Manager API", "version": "1.0.0"}


@app.post("/ideas", response_model=schemas.Idea, status_code=201)
def create_idea(idea: schemas.IdeaCreate, db: Session = Depends(get_db)):
    """Create a new idea."""
    return crud.create_idea(db, idea)


@app.get("/ideas", response_model=List[schemas.Idea])
def get_ideas(
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    category: Optional[str] = None,
    priority: Optional[str] = None,
    status: Optional[str] = None,
    tags: Optional[str] = None,  # Comma-separated tags
    db: Session = Depends(get_db)
):
    """Get all ideas with optional filtering."""
    tag_list = tags.split(",") if tags else None
    return crud.get_ideas(
        db,
        skip=skip,
        limit=limit,
        search=search,
        category=category,
        priority=priority,
        status=status,
        tags=tag_list
    )


@app.get("/ideas/{idea_id}", response_model=schemas.Idea)
def get_idea(idea_id: int, db: Session = Depends(get_db)):
    """Get a single idea by ID."""
    db_idea = crud.get_idea(db, idea_id)
    if not db_idea:
        raise HTTPException(status_code=404, detail="Idea not found")
    return db_idea


@app.put("/ideas/{idea_id}", response_model=schemas.Idea)
def update_idea(idea_id: int, idea_update: schemas.IdeaUpdate, db: Session = Depends(get_db)):
    """Update an existing idea."""
    db_idea = crud.update_idea(db, idea_id, idea_update)
    if not db_idea:
        raise HTTPException(status_code=404, detail="Idea not found")
    return db_idea


@app.delete("/ideas/{idea_id}", status_code=204)
def delete_idea(idea_id: int, db: Session = Depends(get_db)):
    """Delete an idea."""
    success = crud.delete_idea(db, idea_id)
    if not success:
        raise HTTPException(status_code=404, detail="Idea not found")
    return None


@app.get("/tags", response_model=List[schemas.Tag])
def get_tags(db: Session = Depends(get_db)):
    """Get all tags."""
    return crud.get_all_tags(db)


@app.get("/categories", response_model=List[str])
def get_categories(db: Session = Depends(get_db)):
    """Get all unique categories."""
    return crud.get_all_categories(db)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
