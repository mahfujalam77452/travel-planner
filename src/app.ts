import express from 'express';
import { errorHandler } from './middleware/error.middleware';
import { authRoutes } from './modules/auth/auth.routes';
import { tripRoutes } from './modules/trips/trip.routes';
import { userRoutes } from './modules/users/user.routes';
import { destinationController } from './container';
import { destinationRoutes } from './modules/destinations/destination.routes';
import { itineraryRoutes } from './modules/itinerary/itinerary.routes';
import { expenseRoutes } from './modules/expenses/expense.routes';



export const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.get('/api/destinations', destinationController.listAvailable);
app.use('/api/trips/:id/destinations', destinationRoutes);
app.use('/api/trips/:id/itinerary', itineraryRoutes);
app.use('/api/trips/:id/expenses', expenseRoutes);
app.use(errorHandler); 