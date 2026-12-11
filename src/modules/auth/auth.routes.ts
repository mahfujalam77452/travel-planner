import { Router } from 'express';
import { z } from 'zod';
import { authController } from '../../container';
import { validateBody } from '../../middleware/validation.middleware';

const email = z.string().trim().toLowerCase().email();
const registerSchema = z.object({ name: z.string().trim().min(2), email, password: z.string().min(8).max(72) });
const loginSchema = z.object({ email, password: z.string().min(1) });

export const authRoutes = Router();
authRoutes.post('/register', validateBody(registerSchema), authController.register);
authRoutes.post('/login', validateBody(loginSchema), authController.login);