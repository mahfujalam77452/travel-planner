import { app } from './app';
import { sequelize } from './config/database';
import { env } from './config/environment';
import './models';
import { logger } from './utils/logger';

async function start() {
  await sequelize.authenticate();
  await sequelize.sync(); // development only: creates missing tables
  app.listen(env.port, () => logger.info(`Server running on http://localhost:${env.port}`));
}

start().catch((error) => {
  logger.fatal({ err: error }, 'Failed to start');
  process.exit(1);
});