# Travel Planner API

Backend for planning trips: destinations, daily itinerary, expenses, budget summary and weather.

## Stack
Node.js, Express, TypeScript, PostgreSQL, Sequelize, JWT, Zod, Vitest, Docker.

## Architecture
Routes -> Controllers -> Services -> Repositories -> Database.
Patterns: Singleton (database), Simple Factory (expenses), Strategy (budget),
Adapter (weather API), Observer (trip events), Repository, Dependency Injection.

## Run with Docker
```bash
cp .env.example .env   # then fill in JWT_SECRET and the SMTP values
docker compose up --build
```

## Run locally
```bash
docker compose up -d db
npm install
npm run dev
```

## Test
```bash
npm test
```

## API docs
Swagger UI: http://localhost:3000/api/docs