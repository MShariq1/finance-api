import 'dotenv/config';
import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import { authRouter } from './routes/auth.routes.js';
import { expenseRouter } from './routes/expense.routes.js';
import { sendError, sendSuccess } from './utils/respond.js';
import { logError } from './utils/log-error.js';

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  return sendSuccess(res, 'Finance API is running', {
    endpoints: [
      'POST /api/register',
      'POST /api/login',
      'GET /api/expenses?userId=1',
      'POST /api/expenses',
      'PUT /api/expenses/:id',
    ],
  });
});

app.use('/api', authRouter);
app.use('/api', expenseRouter);

app.use((_req, res) => {
  return sendError(res, 'Route not found', 404);
});

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const malformed = error?.type === 'entity.parse.failed';
  if (!malformed) logError('API request failed', error);
  return sendError(res, malformed ? 'Invalid JSON body' : 'Database request failed', malformed ? 400 : 500);
};
app.use(errorHandler);

app.listen(port, process.env.HOST ?? '0.0.0.0', () => {
  console.log(`Finance API running on port ${port}`);
});
