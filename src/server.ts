import { app } from './app';
import { sequelize } from './config/database';
import { env } from './config/environment';
import './models';

async function start() {
  await sequelize.authenticate();
  await sequelize.sync(); // শুধু development এর জন্য: না থাকা table তৈরি করে
  app.listen(env.port, () => console.log(`Server running on http://localhost:${env.port}`));
}

start().catch((error) => {
  console.error('Failed to start:', error);
  process.exit(1);
});