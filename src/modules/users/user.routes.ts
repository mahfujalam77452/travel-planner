import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';
import { getProfile, updateProfile } from './user.controller';

export const userRoutes = Router();
userRoutes.use(requireAuth);
userRoutes.get('/me', getProfile);
userRoutes.put('/me', validateBody(z.object({ name: z.string().trim().min(2) })), updateProfile);