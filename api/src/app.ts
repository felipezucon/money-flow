import Fastify from 'fastify';
import type { FastifyInstance } from 'fastify';
import routes from './routes/index';
import fastifyCors from '@fastify/cors';
import { env } from './schemas/env';

const app: FastifyInstance = Fastify({
  logger: { level: env.NODE_ENV === 'dev' ? 'info' : 'error' },
});

app.register(fastifyCors, {
  origin: true,
  methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
});

app.register(routes, { prefix: '/api' });

export default app;
