import { asyncRoute } from '../utils/async-route.js';
import { Router } from 'express';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../db.js';
import { sendError, sendSuccess } from '../utils/respond.js';

type UserResult = RowDataPacket & {
  id: number;
  name: string;
  email: string;
};

export const authRouter = Router();

authRouter.post('/register', asyncRoute(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return sendError(res, 'Name, email and password are required');
  }

  const [existingUsers] = await pool.execute<UserResult[]>(
    'SELECT id FROM users WHERE email = ? LIMIT 1',
    [email],
  );

  if (existingUsers.length > 0) {
    return sendError(res, 'Email already exists', 409);
  }

  const [result] = await pool.execute<ResultSetHeader>(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password],
  );

  return sendSuccess(
    res,
    'User registered successfully',
    { id: result.insertId, name, email },
    201,
  );
}));

authRouter.post('/login', asyncRoute(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, 'Email and password are required');
  }

  const [users] = await pool.execute<UserResult[]>(
    'SELECT id, name, email FROM users WHERE email = ? AND password = ? LIMIT 1',
    [email, password],
  );

  if (users.length === 0) {
    return sendError(res, 'Invalid email or password', 401);
  }

  return sendSuccess(res, 'Login successful', users[0]);
}));
