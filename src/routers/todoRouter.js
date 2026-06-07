import express from "express";
import { createTodo, deleteTodo, getAllTodo, updateTodo } from "../controllers/todoController.js";
import { hashToken } from "../middleware/hashToken.js";

const todoRouter = express.Router()

todoRouter.post('/create', hashToken ,createTodo);
todoRouter.get('/get', hashToken ,getAllTodo);
todoRouter.delete('/del/:id', hashToken ,deleteTodo);
todoRouter.patch('/update/:id', hashToken ,updateTodo);


export default todoRouter;