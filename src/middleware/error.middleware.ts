import { ErrorRequestHandler } from 'express';
import { UniqueConstraintError } from 'sequelize';
import { ZodError } from 'zod';
import { AppError } from '../utils/app-error';
import { logger } from '../utils/logger';

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    const errors = err.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return void res.status(400).json({ message: 'Validation failed', errors });
  }
  if (err instanceof AppError) return void res.status(err.status).json({ message: err.message });
  if (err instanceof UniqueConstraintError) return void res.status(409).json({ message: 'Already exists' });
  if (err.type === 'entity.parse.failed') return void res.status(400).json({ message: 'Invalid JSON' });
  logger.error({ err }, 'Unhandled error');
  res.status(500).json({ message: 'Internal server error' });
};