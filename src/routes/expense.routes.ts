import { asyncRoute } from '../utils/async-route.js';
import { Router } from 'express';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../db.js';
import { sendError, sendSuccess } from '../utils/respond.js';

type ExpenseResult = RowDataPacket & {
  id: number;
  user_id: number;
  title: string;
  amount: string;
  location: string | null;
  expense_date: string;
  created_at: string;
};

export const expenseRouter = Router();

expenseRouter.get('/expenses', asyncRoute(async (req, res) => {
  const userId = Number(req.query.userId);

  if (!userId) {
    return sendError(res, 'userId query parameter is required');
  }

  const [expenses] = await pool.execute<ExpenseResult[]>(
    `SELECT id, user_id, title, amount, location, expense_date, created_at
     FROM expenses
     WHERE user_id = ?
     ORDER BY expense_date DESC, id DESC`,
    [userId],
  );

  return sendSuccess(res, 'Expenses fetched successfully', expenses);
}));

expenseRouter.post('/expenses', asyncRoute(async (req, res) => {
  const { userId, title, amount, location, expenseDate } = req.body;

  if (!userId || !title || !amount || !expenseDate) {
    return sendError(res, 'userId, title, amount and expenseDate are required');
  }

  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO expenses (user_id, title, amount, location, expense_date)
     VALUES (?, ?, ?, ?, ?)`,
    [userId, title, amount, location ?? null, expenseDate],
  );

  return sendSuccess(
    res,
    'Expense added successfully',
    {
      id: result.insertId,
      userId,
      title,
      amount,
      location: location ?? null,
      expenseDate,
    },
    201,
  );
}));

expenseRouter.put('/expenses/:id', asyncRoute(async (req, res) => {
  const expenseId = Number(req.params.id);
  const { userId, title, amount, location, expenseDate } = req.body;

  if (!expenseId) {
    return sendError(res, 'Valid expense id is required');
  }

  if (!userId || !title || !amount || !expenseDate) {
    return sendError(res, 'userId, title, amount and expenseDate are required');
  }

  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE expenses
     SET title = ?, amount = ?, location = ?, expense_date = ?
     WHERE id = ? AND user_id = ?`,
    [title, amount, location ?? null, expenseDate, expenseId, userId],
  );

  if (result.affectedRows === 0) {
    return sendError(res, 'Expense not found for this user', 404);
  }

  return sendSuccess(res, 'Expense updated successfully', {
    id: expenseId,
    userId,
    title,
    amount,
    location: location ?? null,
    expenseDate,
  });
}));
