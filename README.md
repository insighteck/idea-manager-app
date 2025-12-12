# 💡 Idea Manager

A full-stack web application to help you capture, organize, and track your brilliant ideas. Built with React + TypeScript frontend and Python + FastAPI backend.

## ✨ Features

- **CRUD Operations**: Create, read, update, and delete ideas
- **Categories & Tags**: Organize ideas with custom categories and multiple tags
- **Search & Filter**:
  - Full-text search across titles and descriptions
  - Filter by category, priority, and status
  - Filter by multiple tags
- **Priority Tracking**: Mark ideas as high, medium, or low priority
- **Status Tracking**: Track ideas through their lifecycle (new, in-progress, done, archived)
- **Statistics Dashboard**: View counts of ideas by status
- **Responsive UI**: Beautiful, modern interface with gradient headers and card-based layout

## 🛠️ Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite** for fast development and building
- **CSS3** with modern styling (gradients, shadows, animations)

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **SQLite** - Lightweight database
- **Pydantic** - Data validation

## 📋 Prerequisites

- **Python 3.8+**
- **Node.js 16+** and npm
- **Git** (for cloning and version control)

## 🚀 Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the backend server:
   ```bash
   python main.py
   ```

   The API will be available at `http://localhost:8000`
   - API documentation: `http://localhost:8000/docs`
   - Alternative docs: `http://localhost:8000/redoc`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## 📖 Usage

### Creating an Idea

1. Click the **"+ New Idea"** button
2. Fill in the form:
   - **Title** (required): Give your idea a name
   - **Description**: Add details about your idea
   - **Category**: Organize by category (e.g., Business, Technology)
   - **Priority**: Set as high, medium, or low
   - **Status**: Choose from new, in-progress, done, or archived
   - **Tags**: Type tags and press Enter to add them
3. Click **"Create Idea"**

### Editing an Idea

1. Click the **"Edit"** button on any idea card
2. Update the fields you want to change
3. Click **"Update Idea"**

### Deleting an Idea

1. Click the **"Delete"** button on any idea card
2. Confirm the deletion

### Filtering Ideas

Use the filter panel to narrow down your ideas:
- **Search**: Search for keywords in titles and descriptions
- **Category**: Filter by specific category
- **Priority**: Show only high, medium, or low priority ideas
- **Status**: Filter by new, in-progress, done, or archived

## 📁 Project Structure

```
idea-manager/
├── backend/
│   ├── main.py           # FastAPI application and routes
│   ├── models.py         # SQLAlchemy database models
│   ├── schemas.py        # Pydantic schemas for validation
│   ├── crud.py           # Database operations
│   ├── database.py       # Database configuration
│   ├── requirements.txt  # Python dependencies
│   └── ideas.db          # SQLite database (created on first run)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IdeaCard.tsx    # Idea card component
│   │   │   ├── IdeaForm.tsx    # Form for create/edit
│   │   │   └── Filters.tsx     # Filter panel component
│   │   ├── App.tsx             # Main application component
│   │   ├── App.css             # Application styles
│   │   ├── api.ts              # API client
│   │   └── types.ts            # TypeScript type definitions
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🔌 API Endpoints

### Ideas

- `GET /ideas` - Get all ideas (with optional filters)
  - Query params: `search`, `category`, `priority`, `status`, `tags`
- `POST /ideas` - Create a new idea
- `GET /ideas/{id}` - Get a specific idea
- `PUT /ideas/{id}` - Update an idea
- `DELETE /ideas/{id}` - Delete an idea

### Tags

- `GET /tags` - Get all tags

### Categories

- `GET /categories` - Get all unique categories

## 🎨 Features in Detail

### Priority Levels
- **High**: Red badge - urgent or important ideas
- **Medium**: Orange badge - normal priority ideas
- **Low**: Green badge - ideas to consider later

### Status Workflow
- **New**: Blue badge - newly created ideas
- **In Progress**: Orange badge - ideas being worked on
- **Done**: Green badge - completed ideas
- **Archived**: Gray badge - ideas put on hold

### Tags System
- Add unlimited tags to each idea
- Filter ideas by multiple tags
- Tags are shared across all ideas
- Auto-complete from existing tags

## 🔧 Development

### Backend Development

Run the server with auto-reload:
```bash
uvicorn main:app --reload
```

### Frontend Development

The Vite dev server includes:
- Hot Module Replacement (HMR)
- Fast refresh for React components
- TypeScript type checking

### Build for Production

Frontend:
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`

## 🐛 Troubleshooting

### Backend won't start
- Ensure Python 3.8+ is installed
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Verify port 8000 is not in use

### Frontend won't start
- Ensure Node.js 16+ is installed
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Verify port 5173 is not in use

### Cannot connect to backend
- Ensure the backend server is running on `http://localhost:8000`
- Check browser console for CORS errors
- Verify the API_BASE_URL in `frontend/src/api.ts`

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 🚀 Future Enhancements

Potential features to add:
- User authentication and multi-user support
- Idea sharing and collaboration
- File attachments
- Due dates and reminders
- Dark mode
- Export to PDF/CSV
- Rich text editor for descriptions
- Drag-and-drop to change status
- Kanban board view
