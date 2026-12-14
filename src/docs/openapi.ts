import { DESTINATIONS } from '../config/destinations';

const bearer = [{ bearerAuth: [] }];
const json = (schema: object) => ({ 'application/json': { schema } });
const body = (schema: object) => ({ required: true, content: json(schema) });
const ok = (description: string, schema?: object) => ({ description, ...(schema && { content: json(schema) }) });
const idParam = { name: 'id', in: 'path', required: true, schema: { type: 'integer' } };
const std = {
  400: { $ref: '#/components/responses/ValidationError' },
  401: { $ref: '#/components/responses/Unauthorized' },
  404: { $ref: '#/components/responses/NotFound' },
};

const tripInput = {
  type: 'object',
  required: ['title', 'startDate', 'endDate', 'budget'],
  properties: {
    title: { type: 'string', example: "Cox's Bazar Tour" },
    startDate: { type: 'string', format: 'date', example: '2026-12-20' },
    endDate: { type: 'string', format: 'date', example: '2026-12-24' },
    budget: { type: 'number', example: 20000 },
    budgetType: { type: 'string', enum: ['fixed', 'per_person', 'daily'] },
    travelers: { type: 'integer', example: 1 },
  },
};
const tripUpdate = { type: 'object', minProperties: 1, properties: tripInput.properties };

export const openApiSpec = {
  openapi: '3.0.3',
  info: { title: 'Travel Planner API', version: '1.0.0', description: 'Trips, itinerary, expenses, budget and weather.' },
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    responses: {
      ValidationError: ok('Validation failed'),
      Unauthorized: ok('Missing or invalid token'),
      NotFound: ok('Resource not found'),
    },
  },
  paths: {
    '/health': { get: { tags: ['System'], summary: 'Health check', responses: { 200: ok('Service is up') } } },
    '/api/auth/register': {
      post: {
        tags: ['Auth'], summary: 'Register a user',
        requestBody: body({
          type: 'object', required: ['name', 'email', 'password'],
          properties: { name: { type: 'string' }, email: { type: 'string' }, password: { type: 'string', minLength: 8 } },
        }),
        responses: { 201: ok('User created'), 400: std[400], 409: ok('Email already registered') },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'], summary: 'Log in and receive a JWT',
        requestBody: body({
          type: 'object', required: ['email', 'password'],
          properties: { email: { type: 'string' }, password: { type: 'string' } },
        }),
        responses: { 200: ok('JWT token'), 400: std[400], 401: ok('Wrong email or password') },
      },
    },
    '/api/users/me': {
      get: { tags: ['Users'], summary: 'Get my profile', security: bearer, responses: { 200: ok('Profile'), 401: std[401] } },
      patch: {
        tags: ['Users'], summary: 'Partially update my profile', security: bearer,
        requestBody: body({ type: 'object', required: ['name'], properties: { name: { type: 'string' } } }),
        responses: { 200: ok('Updated profile'), 400: std[400], 401: std[401] },
      },
    },
    '/api/destinations': {
      get: { tags: ['Destinations'], summary: 'List predefined destinations', responses: { 200: ok('Destinations') } },
    },
    '/api/trips': {
      post: {
        tags: ['Trips'], summary: 'Create a trip', security: bearer, requestBody: body(tripInput),
        responses: { 201: ok('Trip created'), 400: std[400], 401: std[401], 409: ok('Trip dates overlap with an existing trip') },
      },
      get: { tags: ['Trips'], summary: 'List my trips', security: bearer, responses: { 200: ok('Trips'), 401: std[401] } },
    },
    '/api/trips/weather': {
      get: {
        tags: ['Weather'], summary: 'Get weather for a predefined destination', security: bearer,
        parameters: [{
          name: 'destination', in: 'query', required: true,
          schema: { type: 'string', enum: DESTINATIONS.map((d) => d.name) },
        }],
        responses: { 200: ok('Weather'), 400: std[400], 401: std[401], 502: ok('Weather service unavailable') },
      },
    },
    '/api/trips/{id}': {
      get: { tags: ['Trips'], summary: 'Get a trip', security: bearer, parameters: [idParam], responses: { 200: ok('Trip'), 401: std[401], 404: std[404] } },
      patch: {
        tags: ['Trips'], summary: 'Partially update a trip', security: bearer, parameters: [idParam], requestBody: body(tripUpdate),
        responses: {
          200: ok('Updated trip'),
          400: ok('Invalid request, empty patch, or update would exclude existing expenses or itinerary activities'),
          401: std[401],
          404: std[404],
          409: ok('Trip dates overlap with another trip'),
        },
      },
      delete: { tags: ['Trips'], summary: 'Delete a trip', security: bearer, parameters: [idParam], responses: { 204: ok('Deleted'), 401: std[401], 404: std[404] } },
    },
    '/api/trips/{id}/summary': {
      get: { tags: ['Budget'], summary: 'Get the budget summary', security: bearer, parameters: [idParam], responses: { 200: ok('Budget summary'), 401: std[401], 404: std[404] } },
    },
    '/api/trips/{id}/destinations': {
      post: {
        tags: ['Destinations'], summary: 'Add a destination to a trip', security: bearer, parameters: [idParam],
        requestBody: body({
          type: 'object', required: ['destination'],
          properties: { destination: { type: 'string', enum: DESTINATIONS.map((d) => d.name) } },
        }),
        responses: { 201: ok('Destination added'), 400: std[400], 401: std[401], 404: std[404], 409: ok('Already added') },
      },
      get: { tags: ['Destinations'], summary: 'List destinations of a trip', security: bearer, parameters: [idParam], responses: { 200: ok('Destinations'), 401: std[401], 404: std[404] } },
    },
    '/api/trips/{id}/itinerary': {
      post: {
        tags: ['Itinerary'], summary: 'Add an activity', security: bearer, parameters: [idParam],
        requestBody: body({
          type: 'object', required: ['dayNumber', 'activity', 'estimatedCost'],
          properties: {
            dayNumber: { type: 'integer', example: 1 },
            activity: { type: 'string', example: 'Hotel check-in' },
            estimatedCost: { type: 'number', example: 3000 },
          },
        }),
        responses: { 201: ok('Activity added'), 400: std[400], 401: std[401], 404: std[404] },
      },
      get: { tags: ['Itinerary'], summary: 'List activities', security: bearer, parameters: [idParam], responses: { 200: ok('Activities'), 401: std[401], 404: std[404] } },
    },
    '/api/trips/{id}/expenses': {
      post: {
        tags: ['Expenses'], summary: 'Add an expense',
        description: 'details: accommodation needs nights, transport needs from and to, food accepts mealType, activity accepts location.',
        security: bearer, parameters: [idParam],
        requestBody: body({
          type: 'object', required: ['category', 'title', 'amount', 'spentOn'],
          properties: {
            category: { type: 'string', enum: ['accommodation', 'transport', 'food', 'activity'] },
            title: { type: 'string', example: 'Bus ticket' },
            amount: { type: 'number', example: 1200 },
            spentOn: { type: 'string', format: 'date', example: '2026-12-20', description: 'Must fall within the trip dates.' },
            details: { type: 'object', example: { from: 'Dhaka', to: "Cox's Bazar" } },
          },
        }),
        responses: { 201: ok('Expense added'), 400: ok('Invalid expense or spentOn is outside the trip dates'), 401: std[401], 404: std[404] },
      },
      get: { tags: ['Expenses'], summary: 'List expenses', security: bearer, parameters: [idParam], responses: { 200: ok('Expenses'), 401: std[401], 404: std[404] } },
    },
  },
};