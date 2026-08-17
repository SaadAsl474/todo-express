export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

// Used for POST — client must send title, description is optional, completed defaults to false
export interface CreateTodoDto {
  title: string;
  description?: string;
}

// Used for PUT — client must send the FULL object (title + description + completed)
export interface ReplaceTodoDto {
  title: string;
  description: string;
  completed: boolean;
}

// Used for PATCH — every field optional, client sends only what changes
export interface UpdateTodoDto {
  title?: string;
  description?: string;
  completed?: boolean;
}
