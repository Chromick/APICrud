
import express from 'express';
import { Todo } from '../models/Todo.js';
import { authRequired } from '../middlewares/auth.js';
import { z } from 'zod';

const router = express.Router();

// Schema de validação para criar/atualizar todo
const todoSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  done: z.boolean().optional()
});

// Middleware de validação
const validateTodo = (req, res, next) => {
  const parsed = todoSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ 
      error: 'Dados inválidos', 
      details: parsed.error.flatten() 
    });
  }
  req.body = parsed.data;
  next();
};

// POST /todos - Criar todo
router.post('/', authRequired, validateTodo, async (req, res) => {
  try {
    const { title, done = false } = req.body;
    
    const todo = new Todo({
      title,
      done,
      owner: req.user.id
    });
    
    await todo.save();
    
    res.status(201).json({
      id: todo._id,
      title: todo.title,
      done: todo.done,
      owner: todo.owner,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt
    });
  } catch (error) {
    console.error('Erro ao criar todo:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// GET /todos - Listar todos do usuário
router.get('/', authRequired, async (req, res) => {
  try {
    const todos = await Todo.find({ owner: req.user.id })
      .sort({ createdAt: -1 });
    
    res.json(todos.map(todo => ({
      id: todo._id,
      title: todo.title,
      done: todo.done,
      owner: todo.owner,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt
    })));
  } catch (error) {
    console.error('Erro ao listar todos:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// GET /todos/:id - Buscar todo específico
router.get('/:id', authRequired, async (req, res) => {
  try {
    const { id } = req.params;
    
    const todo = await Todo.findOne({ 
      _id: id, 
      owner: req.user.id 
    });
    
    if (!todo) {
      return res.status(404).json({ error: 'Todo não encontrado' });
    }
    
    res.json({
      id: todo._id,
      title: todo.title,
      done: todo.done,
      owner: todo.owner,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt
    });
  } catch (error) {
    console.error('Erro ao buscar todo:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// PUT /todos/:id - Atualizar todo
router.put('/:id', authRequired, validateTodo, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, done } = req.body;
    
    const todo = await Todo.findOneAndUpdate(
      { _id: id, owner: req.user.id },
      { title, done },
      { new: true, runValidators: true }
    );
    
    if (!todo) {
      return res.status(404).json({ error: 'Todo não encontrado' });
    }
    
    res.json({
      id: todo._id,
      title: todo.title,
      done: todo.done,
      owner: todo.owner,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt
    });
  } catch (error) {
    console.error('Erro ao atualizar todo:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// DELETE /todos/:id - Deletar todo
router.delete('/:id', authRequired, async (req, res) => {
  try {
    const { id } = req.params;
    
    const todo = await Todo.findOneAndDelete({ 
      _id: id, 
      owner: req.user.id 
    });
    
    if (!todo) {
      return res.status(404).json({ error: 'Todo não encontrado' });
    }
    
    res.json({ message: 'Todo deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar todo:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

export default router;
