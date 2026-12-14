import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/environment';
import { destinationController } from './container';
import { openApiSpec } from './docs/openapi';
import { errorHandler } from './middleware/error.middleware';
import { authRoutes } from './modules/auth/auth.routes';
import { destinationRoutes } from './modules/destinations/destination.routes';
import { expenseRoutes } from './modules/expenses/expense.routes';
import { itineraryRoutes } from './modules/itinerary/itinerary.routes';
import { tripRoutes } from './modules/trips/trip.routes';
import { userRoutes } from './modules/users/user.routes';
import { logger } from './utils/logger';

const limiterOptions = { standardHeaders: 'draft-7', legacyHeaders: false } as const;
const apiLimiter = rateLimit({ ...limiterOptions, windowMs: 15 * 60 * 1000, limit: 300 });
const authLimiter = rateLimit({ ...limiterOptions, windowMs: 15 * 60 * 1000, limit: 20 });

export const app = express();

app.use(pinoHttp({
  logger,
  serializers: {
    req: (req) => ({ method: req.method, url: req.url }),
    res: (res) => ({ statusCode: res.statusCode }),
  },
}));

// Swagger UI needs inline scripts, so it is mounted before helmet applies its strict CSP
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: '10kb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', userRoutes);
app.get('/api/destinations', destinationController.listAvailable);
app.use('/api/trips', tripRoutes);
app.use('/api/trips/:id/destinations', destinationRoutes);
app.use('/api/trips/:id/itinerary', itineraryRoutes);
app.use('/api/trips/:id/expenses', expenseRoutes);

app.use(errorHandler); 