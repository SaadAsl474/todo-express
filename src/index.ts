import express, { Request, Response } from "express";
import todoRoutes from "./routes/todoRoutes";
import { notFoundHandler, globalErrorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Simple root route — just confirms the server is alive
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Todo API is running",
    endpoints: {
      "GET /api/todos": "list all todos (optional ?completed=true|false)",
      "GET /api/todos/:id": "get one todo",
      "POST /api/todos": "create a todo",
      "PUT /api/todos/:id": "replace a todo (full body required)",
      "PATCH /api/todos/:id": "partially update a todo",
      "DELETE /api/todos/:id": "delete a todo",
    },
  });
});

app.use("/api/todos", todoRoutes);

// Order matters: notFound catches unmatched routes, error handler catches thrown errors
app.use(notFoundHandler);
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Todo API running at http://localhost:${PORT}`);
});
