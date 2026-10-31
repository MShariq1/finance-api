import type { Response } from 'express';
import type { ApiResponse } from '../types.js';

export function sendSuccess<T>(
  res: Response,
  message: string,
  data?: T,
  statusCode = 200,
) {
  const body: ApiResponse<T> = { success: true, message, data };
  return res.status(statusCode).json(body);
}

export function sendError(res: Response, message: string, statusCode = 400) {
  const body: ApiResponse<never> = { success: false, message };
  return res.status(statusCode).json(body);
}
