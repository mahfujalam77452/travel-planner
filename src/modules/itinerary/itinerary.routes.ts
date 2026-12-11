import { Router } from 'express';
import { z } from 'zod';
import { itineraryController } from '../../container';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';

const schema = z.object({
  dayNumber: z.number().int().positive(),
  activity: z.string().trim().min(2),
  estimatedCost: z.number().nonnegative(),
});

export const itineraryRoutes = Router({ mergeParams: true });
itineraryRoutes.use(requireAuth);
itineraryRoutes.route('/').post(validateBody(schema), itineraryController.add).get(itineraryController.list);