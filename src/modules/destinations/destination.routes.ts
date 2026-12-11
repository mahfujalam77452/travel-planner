import { Router } from 'express';
import { z } from 'zod';
import { destinationController } from '../../container';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';

export const destinationRoutes = Router({ mergeParams: true });
destinationRoutes.use(requireAuth);
destinationRoutes.route('/')
  .post(validateBody(z.object({ destination: z.string().min(1) })), destinationController.add)
  .get(destinationController.list);