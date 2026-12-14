import { Router } from 'express';
import { z } from 'zod';
import { userController } from '../../container';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';

export const userRoutes = Router();
userRoutes.use(requireAuth);
userRoutes.get('/me', userController.getProfile);
userRoutes.patch('/me', validateBody(z.object({ name: z.string().trim().min(2) })), userController.updateProfile);