import { Request, Response } from "express";
import { todos, getNextId } from "../data/todos";
import { Todo, CreateTodoDto, ReplaceTodoDto, UpdateTodoDto } from "../types/todo";

// ---------- GET /api/todos ----------
// Supports optional ?completed=true|false filter (query param, not required)
export function getAllTodos(req: Request, res: Response): void {
  const { completed } = req.query;

  let result: Todo[] = todos;

  if (completed !== undefined) {
    if (completed !== "true" && completed !== "false") {
      // 400 — client sent a query param but the value is invalid
      res.status(400).json({
        error: "Bad Request",
        message: "'completed' query param must be 'true' or 'false'",
      });
      return;
    }
    const flag = completed === "true";
    result = todos.filter((t) => t.completed === flag);
  }

  // 200 — request understood, data returned (even if array is empty)
  res.status(200).json({ count: result.length, data: result });
}

// ---------- GET /api/todos/:id ----------
export function getTodoById(req: Request, res: Response): void {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    // 400 — the id in the URL is not even a valid number
    res.status(400).json({ error: "Bad Request", message: "id must be a number" });
    return;
  }

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    // 404 — id is valid format, but no such resource exists
    res.status(404).json({ error: "Not Found", message: `Todo with id ${id} not found` });
    return;
  }

  res.status(200).json({ data: todo });
}

// ---------- POST /api/todos ----------
// Creates a brand-new resource
export function createTodo(req: Request, res: Response): void {
  const body: CreateTodoDto = req.body;

  if (!body || typeof body.title !== "string" || body.title.trim() === "") {
    // 422 — request is well-formed JSON, but fails business/validation rules
    res.status(422).json({
      error: "Unprocessable Entity",
      message: "'title' is required and must be a non-empty string",
    });
    return;
  }

  const now = new Date().toISOString();
  const newTodo: Todo = {
    id: getNextId(),
    title: body.title.trim(),
    description: body.description?.trim() ?? "",
    completed: false,
    createdAt: now,
    updatedAt: now,
  };

  todos.push(newTodo);

  // 201 — new resource created. Location header points to where it now lives.
  res
    .status(201)
    .location(`/api/todos/${newTodo.id}`)
    .json({ message: "Todo created", data: newTodo });
}

// ---------- PUT /api/todos/:id ----------
// Full replace: client must send the WHOLE object. Missing fields are an error,
// not "leave as is" — that distinction is what separates PUT from PATCH.
export function replaceTodo(req: Request, res: Response): void {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Bad Request", message: "id must be a number" });
    return;
  }

  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Not Found", message: `Todo with id ${id} not found` });
    return;
  }

  const body: ReplaceTodoDto = req.body;
  const { title, description, completed } = body ?? {};

  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof description !== "string" ||
    typeof completed !== "boolean"
  ) {
    // 422 — PUT requires the complete representation; partial body is invalid here
    res.status(422).json({
      error: "Unprocessable Entity",
      message: "PUT requires 'title' (string), 'description' (string) and 'completed' (boolean) — all required",
    });
    return;
  }

  const existing = todos[index];
  todos[index] = {
    ...existing,
    title: title.trim(),
    description: description.trim(),
    completed,
    updatedAt: new Date().toISOString(),
  };

  // 200 — resource replaced, returning the updated body
  res.status(200).json({ message: "Todo replaced", data: todos[index] });
}

// ---------- PATCH /api/todos/:id ----------
// Partial update: client sends only the fields that change.
export function updateTodo(req: Request, res: Response): void {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Bad Request", message: "id must be a number" });
    return;
  }

  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Not Found", message: `Todo with id ${id} not found` });
    return;
  }

  const body: UpdateTodoDto = req.body ?? {};

  if (Object.keys(body).length === 0) {
    // 400 — technically well formed but there's nothing to update
    res.status(400).json({ error: "Bad Request", message: "Provide at least one field to update" });
    return;
  }

  if (body.title !== undefined && (typeof body.title !== "string" || body.title.trim() === "")) {
    res.status(422).json({ error: "Unprocessable Entity", message: "'title' must be a non-empty string" });
    return;
  }
  if (body.description !== undefined && typeof body.description !== "string") {
    res.status(422).json({ error: "Unprocessable Entity", message: "'description' must be a string" });
    return;
  }
  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    res.status(422).json({ error: "Unprocessable Entity", message: "'completed' must be a boolean" });
    return;
  }

  const existing = todos[index];
  todos[index] = {
    ...existing,
    ...(body.title !== undefined && { title: body.title.trim() }),
    ...(body.description !== undefined && { description: body.description.trim() }),
    ...(body.completed !== undefined && { completed: body.completed }),
    updatedAt: new Date().toISOString(),
  };

  // 200 — partial update applied, return updated resource
  res.status(200).json({ message: "Todo updated", data: todos[index] });
}

// ---------- DELETE /api/todos/:id ----------
export function deleteTodo(req: Request, res: Response): void {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Bad Request", message: "id must be a number" });
    return;
  }

  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Not Found", message: `Todo with id ${id} not found` });
    return;
  }

  todos.splice(index, 1);

  // 204 — success, nothing to send back. Body MUST be empty on a 204.
  res.status(204).send();
}
