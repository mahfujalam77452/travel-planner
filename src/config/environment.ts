import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const env = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: required('DATABASE_URL'),
  jwtSecret: required('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  smtp: {
    host: required('SMTP_HOST'),
    port: Number(process.env.SMTP_PORT) || 587,
    user: required('SMTP_USER'),
    pass: required('SMTP_PASS'),
    from: required('MAIL_FROM'),
  },
  corsOrigin: process.env.CORS_ORIGIN || '*',
};