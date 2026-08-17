# Todo API — Express + TypeScript

A mock-data REST API implementing all five CRUD methods with correct HTTP
status codes. See `HTTP_STATUS_CODES.md` for the full R&D notes.

## Setup

```bash
npm install
npm run dev      # dev mode, auto-restarts on file changes
# or
npm run build && npm start   # compiled build
```

Server runs on `http://localhost:3000`.

## Data model

```ts
{
  id: number,
  title: string,
  description: string,
  completed: boolean,
  createdAt: string,   // ISO timestamp
  updatedAt: string    // ISO timestamp
}
```

Data lives in memory (`src/data/todos.ts`) — resets on restart. Three
sample todos are pre-loaded.

## Endpoints

| Method | URL | Body | Success | Notes |
|---|---|---|---|---|
| GET | `/api/todos` | — | 200 | optional `?completed=true\|false` |
| GET | `/api/todos/:id` | — | 200 | 404 if not found |
| POST | `/api/todos` | `{ title, description? }` | 201 | `title` required |
| PUT | `/api/todos/:id` | `{ title, description, completed }` | 200 | full body required, all 3 fields |
| PATCH | `/api/todos/:id` | any subset of `{ title, description, completed }` | 200 | at least 1 field required |
| DELETE | `/api/todos/:id` | — | 204 | no response body |

## Example requests

```bash
# Create
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs"}'

# Full replace
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","description":"new desc","completed":true}'

# Partial update
curl -X PATCH http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete
curl -X DELETE http://localhost:3000/api/todos/1
```

## Project structure

```
src/
  types/todo.ts          # Todo, CreateTodoDto, ReplaceTodoDto, UpdateTodoDto
  data/todos.ts           # in-memory mock data
  controllers/todoController.ts   # all business logic + status code decisions
  routes/todoRoutes.ts    # route → controller wiring
  middleware/errorHandler.ts      # 404 catch-all + global error handler
  index.ts                # app bootstrap
```

## Gaps / what's NOT covered (be honest about this in viva)

- No real database — resets every restart. If asked "how would you persist
  this," answer: swap `src/data/todos.ts` for a Prisma/Mongoose/SQL layer,
  controller logic stays almost identical.
- No authentication — every request is treated as trusted. No 401/403 usage.
- No automated tests (Jest/Supertest). Worth adding if you have time before
  the deadline — testing status codes is a very natural fit for Supertest
  and would strengthen the submission.
- No rate limiting (429) — not needed for a mock/local project but know the
  concept for viva.
