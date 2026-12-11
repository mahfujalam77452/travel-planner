import express from 'express';
import { errorHandler } from './middleware/error.middleware';
import { authRoutes } from './modules/auth/auth.routes';
import { tripRoutes } from './modules/trips/trip.routes';
import { userRoutes } from './modules/users/user.routes';

export const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.use(errorHandler); 