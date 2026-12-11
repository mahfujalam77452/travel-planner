import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.middleware';
import { validateBody } from '../../middleware/validation.middleware';
import { createTrip, deleteTrip, getTrip, listTrips, updateTrip } from './trip.controller';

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

export const tripRoutes = Router();
tripRoutes.use(requireAuth);
tripRoutes.route('/').post(validateBody(createSchema), createTrip).get(listTrips);
// Phase 3: '/weather' route এখানে, '/:id' এর আগে বসবে
tripRoutes.route('/:id').get(getTrip).put(validateBody(tripFields.partial()), updateTrip).delete(deleteTrip);