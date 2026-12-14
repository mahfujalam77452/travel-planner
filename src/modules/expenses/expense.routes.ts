import { Router } from 'express';
import { z } from 'zod';
import { expenseController } from '../../container';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';

const schema = z.object({
  category: z.enum(['accommodation', 'transport', 'food', 'activity']),
  title: z.string().trim().min(2),
  amount: z.number().positive(),
  spentOn: z.string().date(),
  details: z.record(z.string(), z.unknown()).optional(),
});

export const expenseRoutes = Router({ mergeParams: true });
expenseRoutes.use(requireAuth);
expenseRoutes.route('/').post(validateBody(schema), expenseController.add).get(expenseController.list);