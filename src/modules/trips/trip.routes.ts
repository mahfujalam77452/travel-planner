import { Router } from 'express';
import { z } from 'zod';
import { budgetController, tripController, weatherController } from '../../container';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';

const tripFields = z.object({
  title: z.string().trim().min(2),
  startDate: z.string().date(),
  endDate: z.string().date(),
  budget: z.number().positive(),
  budgetType: z.enum(['fixed', 'per_person', 'daily']).optional(),
  travelers: z.number().int().positive().optional(),
});
const createSchema = tripFields.refine((t) => t.endDate >= t.startDate, {
  message: 'endDate cannot be before startDate',
  path: ['endDate'],
});
const updateSchema = tripFields.partial().refine((t) => Object.keys(t).length > 0, {
  message: 'At least one field must be provided',
});

export const tripRoutes = Router();
tripRoutes.use(requireAuth);
tripRoutes.route('/').post(validateBody(createSchema), tripController.create).get(tripController.list);

tripRoutes.get('/weather', weatherController.get);

tripRoutes.route('/:id')
  .get(tripController.get)
  .patch(validateBody(updateSchema), tripController.update)
  .delete(tripController.delete);
tripRoutes.get('/:id/summary', budgetController.getSummary);
