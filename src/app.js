import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import todoRoutes from './routes/todos.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.get('/', (req, res) => res.json({ ok: true }));

app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);

export default app;
