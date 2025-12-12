from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List, Optional
import models
import schemas


def get_or_create_tag(db: Session, tag_name: str) -> models.Tag:
    """Get existing tag or create a new one."""
    tag = db.query(models.Tag).filter(models.Tag.name == tag_name).first()
    if not tag:
        tag = models.Tag(name=tag_name)
        db.add(tag)
        db.commit()
        db.refresh(tag)
    return tag


def create_idea(db: Session, idea: schemas.IdeaCreate) -> models.Idea:
    """Create a new idea with tags."""
    db_idea = models.Idea(
        title=idea.title,
        description=idea.description,
        category=idea.category,
        priority=idea.priority,
        status=idea.status
    )

    # Add tags
    for tag_name in idea.tag_names:
        tag = get_or_create_tag(db, tag_name)
        db_idea.tags.append(tag)

    db.add(db_idea)
    db.commit()
    db.refresh(db_idea)
    return db_idea


def get_idea(db: Session, idea_id: int) -> Optional[models.Idea]:
    """Get a single idea by ID."""
    return db.query(models.Idea).filter(models.Idea.id == idea_id).first()


def get_ideas(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    category: Optional[str] = None,
    priority: Optional[str] = None,
    status: Optional[str] = None,
    tags: Optional[List[str]] = None
) -> List[models.Idea]:
    """Get all ideas with optional filtering."""
    query = db.query(models.Idea)

    # Search in title and description
    if search:
        search_filter = or_(
            models.Idea.title.ilike(f"%{search}%"),
            models.Idea.description.ilike(f"%{search}%")
        )
        query = query.filter(search_filter)

    # Filter by category
    if category:
        query = query.filter(models.Idea.category == category)

    # Filter by priority
    if priority:
        query = query.filter(models.Idea.priority == priority)

    # Filter by status
    if status:
        query = query.filter(models.Idea.status == status)

    # Filter by tags
    if tags:
        for tag_name in tags:
            query = query.filter(models.Idea.tags.any(models.Tag.name == tag_name))

    return query.order_by(models.Idea.updated_at.desc()).offset(skip).limit(limit).all()


def update_idea(db: Session, idea_id: int, idea_update: schemas.IdeaUpdate) -> Optional[models.Idea]:
    """Update an existing idea."""
    db_idea = get_idea(db, idea_id)
    if not db_idea:
        return None

    update_data = idea_update.model_dump(exclude_unset=True)

    # Handle tags separately
    if "tag_names" in update_data:
        tag_names = update_data.pop("tag_names")
        db_idea.tags = []
        for tag_name in tag_names:
            tag = get_or_create_tag(db, tag_name)
            db_idea.tags.append(tag)

    # Update other fields
    for field, value in update_data.items():
        setattr(db_idea, field, value)

    db.commit()
    db.refresh(db_idea)
    return db_idea


def delete_idea(db: Session, idea_id: int) -> bool:
    """Delete an idea."""
    db_idea = get_idea(db, idea_id)
    if not db_idea:
        return False

    db.delete(db_idea)
    db.commit()
    return True


def get_all_tags(db: Session) -> List[models.Tag]:
    """Get all tags."""
    return db.query(models.Tag).order_by(models.Tag.name).all()


def get_all_categories(db: Session) -> List[str]:
    """Get all unique categories."""
    categories = db.query(models.Idea.category).distinct().all()
    return [cat[0] for cat in categories if cat[0] is not None]
