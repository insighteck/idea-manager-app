import React, { useEffect, useState } from 'react';
import './App.css';
import { api } from './api';
import { Idea, IdeaCreate, IdeaUpdate, FilterParams } from './types';
import { IdeaCard } from './components/IdeaCard';
import { IdeaForm } from './components/IdeaForm';
import { Filters } from './components/Filters';

function App() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterParams>({});
  const [showModal, setShowModal] = useState(false);
  const [editingIdea, setEditingIdea] = useState<Idea | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIdeas();
    loadCategories();
  }, [filters]);

  const loadIdeas = async () => {
    try {
      setLoading(true);
      const data = await api.getIdeas(filters);
      setIdeas(data);
    } catch (error) {
      console.error('Failed to load ideas:', error);
      alert('Failed to load ideas. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const handleCreateIdea = async (ideaData: IdeaCreate) => {
    try {
      await api.createIdea(ideaData);
      setShowModal(false);
      loadIdeas();
      loadCategories();
    } catch (error) {
      console.error('Failed to create idea:', error);
      alert('Failed to create idea');
    }
  };

  const handleUpdateIdea = async (ideaData: IdeaCreate) => {
    if (!editingIdea) return;

    try {
      const updateData: IdeaUpdate = {
        title: ideaData.title,
        description: ideaData.description,
        category: ideaData.category,
        priority: ideaData.priority,
        status: ideaData.status,
        tag_names: ideaData.tag_names,
      };
      await api.updateIdea(editingIdea.id, updateData);
      setShowModal(false);
      setEditingIdea(undefined);
      loadIdeas();
      loadCategories();
    } catch (error) {
      console.error('Failed to update idea:', error);
      alert('Failed to update idea');
    }
  };

  const handleDeleteIdea = async (id: number) => {
    if (!confirm('Are you sure you want to delete this idea?')) return;

    try {
      await api.deleteIdea(id);
      loadIdeas();
    } catch (error) {
      console.error('Failed to delete idea:', error);
      alert('Failed to delete idea');
    }
  };

  const handleEditClick = (idea: Idea) => {
    setEditingIdea(idea);
    setShowModal(true);
  };

  const handleNewClick = () => {
    setEditingIdea(undefined);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingIdea(undefined);
  };

  const getStats = () => {
    return {
      total: ideas.length,
      new: ideas.filter(i => i.status === 'new').length,
      inProgress: ideas.filter(i => i.status === 'in-progress').length,
      done: ideas.filter(i => i.status === 'done').length,
    };
  };

  const stats = getStats();

  return (
    <div className="app">
      <div className="header">
        <h1>💡 Idea Manager</h1>
        <p>Capture, organize, and track your brilliant ideas</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h4>Total Ideas</h4>
          <div className="number">{stats.total}</div>
        </div>
        <div className="stat-card">
          <h4>New</h4>
          <div className="number">{stats.new}</div>
        </div>
        <div className="stat-card">
          <h4>In Progress</h4>
          <div className="number">{stats.inProgress}</div>
        </div>
        <div className="stat-card">
          <h4>Done</h4>
          <div className="number">{stats.done}</div>
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-primary" onClick={handleNewClick}>
          + New Idea
        </button>
      </div>

      <Filters
        filters={filters}
        onFilterChange={setFilters}
        categories={categories}
      />

      {loading ? (
        <div className="empty-state">
          <h3>Loading ideas...</h3>
        </div>
      ) : ideas.length === 0 ? (
        <div className="empty-state">
          <h3>No ideas found</h3>
          <p>Start by creating your first idea!</p>
        </div>
      ) : (
        <div className="ideas-grid">
          {ideas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onEdit={handleEditClick}
              onDelete={handleDeleteIdea}
            />
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingIdea ? 'Edit Idea' : 'Create New Idea'}</h2>
            <IdeaForm
              idea={editingIdea}
              onSubmit={editingIdea ? handleUpdateIdea : handleCreateIdea}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
