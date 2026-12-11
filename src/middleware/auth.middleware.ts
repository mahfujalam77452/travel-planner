import { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/environment';
import { AppError } from '../utils/app-error';

export const requireAuth: RequestHandler = (req, res, next) => {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  if (type !== 'Bearer' || !token) throw new AppError(401, 'Token required');
  try {
    const payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] }) as { userId: number };
    res.locals.userId = payload.userId;
  } catch {
    throw new AppError(401, 'Invalid or expired token');
  }
  next();
};