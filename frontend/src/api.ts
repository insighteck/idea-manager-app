import { Idea, IdeaCreate, IdeaUpdate, Tag, FilterParams } from './types';

const API_BASE_URL = 'http://localhost:8000';

export const api = {
  // Ideas
  async getIdeas(filters?: FilterParams): Promise<Idea[]> {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.tags && filters.tags.length > 0) {
      params.append('tags', filters.tags.join(','));
    }

    const url = `${API_BASE_URL}/ideas${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch ideas');
    return response.json();
  },

  async getIdea(id: number): Promise<Idea> {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`);
    if (!response.ok) throw new Error('Failed to fetch idea');
    return response.json();
  },

  async createIdea(idea: IdeaCreate): Promise<Idea> {
    const response = await fetch(`${API_BASE_URL}/ideas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(idea),
    });
    if (!response.ok) throw new Error('Failed to create idea');
    return response.json();
  },

  async updateIdea(id: number, idea: IdeaUpdate): Promise<Idea> {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(idea),
    });
    if (!response.ok) throw new Error('Failed to update idea');
    return response.json();
  },

  async deleteIdea(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete idea');
  },

  // Tags
  async getTags(): Promise<Tag[]> {
    const response = await fetch(`${API_BASE_URL}/tags`);
    if (!response.ok) throw new Error('Failed to fetch tags');
    return response.json();
  },

  // Categories
  async getCategories(): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  },
};
