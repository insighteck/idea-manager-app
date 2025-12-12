import React from 'react';
import { Idea } from '../types';

interface IdeaCardProps {
  idea: Idea;
  onEdit: (idea: Idea) => void;
  onDelete: (id: number) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="idea-card">
      <div className="idea-header">
        <h3 className="idea-title">{idea.title}</h3>
      </div>

      {idea.description && (
        <p className="idea-description">{idea.description}</p>
      )}

      <div className="idea-meta">
        <span className={`badge badge-priority-${idea.priority}`}>
          {idea.priority.toUpperCase()}
        </span>
        <span className={`badge badge-status-${idea.status}`}>
          {idea.status.replace('-', ' ').toUpperCase()}
        </span>
        {idea.category && (
          <span className="badge badge-category">{idea.category}</span>
        )}
      </div>

      {idea.tags.length > 0 && (
        <div className="tags">
          {idea.tags.map((tag) => (
            <span key={tag.id} className="tag">
              {tag.name}
            </span>
          ))}
        </div>
      )}

      <div className="idea-dates">
        Created: {formatDate(idea.created_at)} • Updated: {formatDate(idea.updated_at)}
      </div>

      <div className="idea-actions">
        <button className="btn btn-primary" onClick={() => onEdit(idea)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(idea.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};
