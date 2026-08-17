import { Todo } from "../types/todo";

// In-memory "database" — resets every time the server restarts.
// This is intentional for dummy/mock data practice, not for production use.
export const todos: Todo[] = [
  {
    id: 1,
    title: "Learn TypeScript basics",
    description: "Types, interfaces, generics",
    completed: true,
    createdAt: "2026-08-10T08:00:00.000Z",
    updatedAt: "2026-08-10T08:00:00.000Z",
  },
  {
    id: 2,
    title: "Build Express + TS Todo API",
    description: "Practice all REST methods with correct status codes",
    completed: false,
    createdAt: "2026-08-11T09:30:00.000Z",
    updatedAt: "2026-08-11T09:30:00.000Z",
  },
  {
    id: 3,
    title: "Study HTTP status codes",
    description: "1xx to 5xx — when and why each is used",
    completed: false,
    createdAt: "2026-08-12T10:15:00.000Z",
    updatedAt: "2026-08-12T10:15:00.000Z",
  },
];

// Simple auto-increment counter for new IDs
export let nextId = 4;

export function getNextId(): number {
  return nextId++;
}
