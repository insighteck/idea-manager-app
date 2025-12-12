# Idea Manager - Backend

FastAPI backend for the Idea Manager application.

## Setup

1. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the server:
   ```bash
   python main.py
   ```

   Or with uvicorn directly:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

## API Documentation

Once the server is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Database

The application uses SQLite with the database file `ideas.db` created automatically on first run.

### Models

**Idea**
- id: Integer (primary key)
- title: String (required)
- description: String (optional)
- category: String (optional)
- priority: String (high/medium/low)
- status: String (new/in-progress/done/archived)
- created_at: DateTime
- updated_at: DateTime
- tags: Relationship to Tag model

**Tag**
- id: Integer (primary key)
- name: String (unique)
- ideas: Relationship to Idea model

## Testing the API

You can test the API using curl, httpie, or the built-in Swagger UI:

### Create an idea
```bash
curl -X POST "http://localhost:8000/ideas" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Build a mobile app",
    "description": "Create a mobile version of the idea manager",
    "category": "Technology",
    "priority": "high",
    "status": "new",
    "tag_names": ["mobile", "app", "development"]
  }'
```

### Get all ideas
```bash
curl "http://localhost:8000/ideas"
```

### Search and filter
```bash
curl "http://localhost:8000/ideas?search=mobile&priority=high&tags=development"
```

### Update an idea
```bash
curl -X PUT "http://localhost:8000/ideas/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in-progress",
    "description": "Updated description"
  }'
```

### Delete an idea
```bash
curl -X DELETE "http://localhost:8000/ideas/1"
```
