import { Router } from "express";
import {
  getAllTodos,
  getTodoById,
  createTodo,
  replaceTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController";

const router = Router();

router.get("/", getAllTodos);
router.get("/:id", getTodoById);
router.post("/", createTodo);
router.put("/:id", replaceTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
