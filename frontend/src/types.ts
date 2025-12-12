export type Priority = 'high' | 'medium' | 'low';
export type Status = 'new' | 'in-progress' | 'done' | 'archived';

export interface Tag {
  id: number;
  name: string;
}

export interface Idea {
  id: number;
  title: string;
  description: string | null;
  category: string | null;
  priority: Priority;
  status: Status;
  created_at: string;
  updated_at: string;
  tags: Tag[];
}

export interface IdeaCreate {
  title: string;
  description?: string;
  category?: string;
  priority: Priority;
  status: Status;
  tag_names: string[];
}

export interface IdeaUpdate {
  title?: string;
  description?: string;
  category?: string;
  priority?: Priority;
  status?: Status;
  tag_names?: string[];
}

export interface FilterParams {
  search?: string;
  category?: string;
  priority?: Priority;
  status?: Status;
  tags?: string[];
}
